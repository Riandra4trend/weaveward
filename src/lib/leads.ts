import { createHash, randomUUID } from "node:crypto";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { LeadInput, StoredLead } from "./leads-validation";

type Statement = {
  bind(...values: (string | number)[]): Statement;
  run(): Promise<{ meta: { changes?: number } }>;
};
type LeadDatabase = { prepare(sql: string): Statement };
export type LeadEnvironment = {
  LEADS_DB?: LeadDatabase;
  LEAD_IP_SALT?: string;
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  LEAD_NOTIFICATION_EMAIL?: string;
  LEAD_EMAIL_FROM?: string;
};

export function assertLeadConfiguration(
  cloudflare: boolean,
  env: LeadEnvironment,
  options = {
    production: process.env.NODE_ENV === "production",
    trustedProxy: process.env.TRUST_PROXY === "true",
    turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "",
  },
) {
  if (cloudflare && (!env.LEADS_DB || !env.LEAD_IP_SALT)) {
    throw new Error("Cloudflare lead storage or IP hash salt is not configured.");
  }
  if (!cloudflare && options.production && (!env.LEAD_IP_SALT || !options.trustedProxy)) {
    throw new Error("Node production requires a private IP salt and a trusted reverse proxy.");
  }
  if (Boolean(env.TURNSTILE_SECRET_KEY) !== Boolean(options.turnstileSiteKey)) {
    throw new Error("Both the Turnstile public site key and private secret must be configured.");
  }
}

export function leadEnvironment(): { cloudflare: boolean; env: LeadEnvironment } {
  try {
    const context = getCloudflareContext();
    return { cloudflare: true, env: context.env as LeadEnvironment };
  } catch {
    // Normal next dev / next start uses a durable local directory. Workers must
    // never fall back to their ephemeral filesystem.
    if (typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers") {
      throw new Error("Cloudflare context is unavailable.");
    }
    return { cloudflare: false, env: process.env as LeadEnvironment };
  }
}

export function hashLeadIp(ip: string, salt: string) {
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

let localQueue: Promise<unknown> = Promise.resolve();

/** Local persistence is deliberately limited to a single Node server instance. */
export function saveLocalLead(lead: StoredLead, directory?: string): Promise<boolean> {
  const operation = localQueue.then(async () => {
    const fs = await import("node:fs/promises");
    const path = await import("node:path");
    const storage = directory || process.env.LEADS_DATA_DIR || path.join(process.cwd(), ".data", "leads");
    await fs.mkdir(storage, { recursive: true, mode: 0o700 });
    // These are private runtime records, never build assets or deploy inputs.
    const files = (await fs.readdir(/* turbopackIgnore: true */ storage)).filter((name) => name.endsWith(".json"));
    let recent = 0;
    for (const name of files) {
      const existing = JSON.parse(await fs.readFile(/* turbopackIgnore: true */ path.join(/* turbopackIgnore: true */ storage, name), "utf8")) as StoredLead;
      if (existing.ipHash === lead.ipHash && existing.createdAt > lead.createdAt - 3_600_000) recent++;
      if (recent >= 5) return false;
    }
    const temporary = path.join(storage, `${lead.id}.tmp`);
    await fs.writeFile(temporary, JSON.stringify(lead), { flag: "wx", mode: 0o600 });
    await fs.rename(temporary, path.join(storage, `${lead.id}.json`));
    return true;
  });
  localQueue = operation.catch(() => undefined);
  return operation;
}

export async function saveLead(input: LeadInput, ip: string): Promise<StoredLead | null> {
  const { env, cloudflare } = leadEnvironment();
  assertLeadConfiguration(cloudflare, env);
  const fields = {
    name: input.name, company: input.company, email: input.email,
    whatsapp: input.whatsapp, service: input.service, budget: input.budget,
    message: input.message, consent: input.consent, source: input.source, utm: input.utm,
  };
  const lead: StoredLead = {
    ...fields,
    id: randomUUID(),
    createdAt: Date.now(),
    status: "New",
    ipHash: hashLeadIp(ip, env.LEAD_IP_SALT || "weaveward-local-development"),
  };
  if (env.LEADS_DB) {
    // One atomic statement enforces the rolling limit across all Worker instances.
    const result = await env.LEADS_DB.prepare(
      `INSERT INTO weaveward_leads (id, created_at, ip_hash, status, payload_json)
       SELECT ?, ?, ?, 'New', ? WHERE
       (SELECT COUNT(*) FROM weaveward_leads WHERE ip_hash = ? AND created_at > ?) < 5`,
    ).bind(lead.id, lead.createdAt, lead.ipHash, JSON.stringify(lead), lead.ipHash, lead.createdAt - 3_600_000).run();
    return result.meta.changes === 1 ? lead : null;
  }
  return await saveLocalLead(lead) ? lead : null;
}

export async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = leadEnvironment().env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const result = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token, ...(ip !== "local" ? { remoteip: ip } : {}) }),
      signal: AbortSignal.timeout(10_000),
    });
    const data = await result.json() as { success?: boolean; action?: string };
    return result.ok && data.success === true && data.action === "contact";
  } catch { return false; }
}

/** Save first. An unavailable email provider must never erase a captured lead. */
export async function sendLeadEmails(lead: StoredLead): Promise<boolean> {
  const { env } = leadEnvironment();
  if (!env.RESEND_API_KEY || !env.LEAD_EMAIL_FROM || !env.LEAD_NOTIFICATION_EMAIL) return false;
  const messages = [
    {
      to: env.LEAD_NOTIFICATION_EMAIL,
      reply_to: lead.email,
      subject: "New Weaveward project enquiry",
      text: `Lead reference: ${lead.id}\nName: ${lead.name}\nCompany: ${lead.company || "Not provided"}\nEmail: ${lead.email}\nWhatsApp: ${lead.whatsapp}\nService: ${lead.service}\nBudget: ${lead.budget || "Not provided"}\n\n${lead.message}\n\nSource: ${lead.source}`,
    },
    {
      to: lead.email,
      subject: "Your Weaveward project enquiry has been saved",
      text: `Hi ${lead.name},\n\nThank you for telling us about your project. Your enquiry has been saved for the Weaveward team to review.\n\nReference: ${lead.id}\nService: ${lead.service}\n\nWeaveward`,
    },
  ];
  try {
    const results = await Promise.all(messages.map((message, index) => fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `${lead.id}-${index}`,
      },
      body: JSON.stringify({ from: env.LEAD_EMAIL_FROM, ...message }),
      signal: AbortSignal.timeout(10_000),
    })));
    return results.every((result) => result.ok);
  } catch { return false; }
}
