import "server-only";
import { allowedLeadOrigin, cleanAttribution, leadSchema } from "@/lib/leads-validation";
import { assertLeadConfiguration, leadEnvironment, saveLead, sendLeadEmails, verifyTurnstile } from "@/lib/leads";

function json(body: object, status = 200, extraHeaders: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...extraHeaders } });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || !allowedLeadOrigin(origin, request.url, request.headers.get("host"), process.env.NEXT_PUBLIC_SITE_URL)) {
    return json({ error: "Please submit this form from the Weaveward website." }, 403);
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "Unsupported form format." }, 415);
  }
  if (Number(request.headers.get("content-length") ?? 0) > 16_384) {
    return json({ error: "Your message is too large." }, 413);
  }
  let body: unknown;
  try {
    // Read a bounded stream, even when the client omits Content-Length.
    const reader = request.body?.getReader();
    if (!reader) return json({ error: "Your form is empty." }, 400);
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 16_384) { await reader.cancel(); return json({ error: "Your message is too large." }, 413); }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    body = JSON.parse(new TextDecoder().decode(bytes));
  } catch { return json({ error: "We could not read your form. Please try again." }, 400); }

  // Honeypot submissions do not enter storage or trigger email.
  if (typeof body === "object" && body !== null && "website" in body && body.website) {
    return json({ error: "We could not submit this request." }, 400);
  }
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const fields = Object.fromEntries(parsed.error.issues.map((issue) => [String(issue.path[0]), issue.message]));
    return json({ error: "Please check the highlighted fields.", fields }, 400);
  }
  try {
    const { cloudflare, env } = leadEnvironment();
    assertLeadConfiguration(cloudflare, env);
    const trustedIp = cloudflare
      ? request.headers.get("cf-connecting-ip")?.trim()
      : process.env.TRUST_PROXY === "true"
        ? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
        : undefined;
    if ((cloudflare || process.env.NODE_ENV === "production") && !trustedIp) {
      return json({ error: "The contact form is temporarily unavailable. Please use another contact option." }, 503);
    }
    const ip = trustedIp || "local";
    if (!await verifyTurnstile(parsed.data.turnstileToken, ip)) {
      return json({ error: "Please complete the security check and try again.", fields: { turnstileToken: "Security check failed." } }, 400);
    }
    const input = { ...parsed.data, ...cleanAttribution(parsed.data, origin) };
    const lead = await saveLead(input, ip);
    if (!lead) return json({ error: "You have sent several enquiries recently. Please try again in one hour." }, 429, { "Retry-After": "3600" });
    const emailsSent = await sendLeadEmails(lead);
    return json({ saved: true, reference: lead.id, emailsSent }, 201);
  } catch {
    // Never return infrastructure errors or log personally identifying form data.
    return json({ error: "We could not save your enquiry right now. Please try again shortly or use another contact option." }, 503);
  }
}
