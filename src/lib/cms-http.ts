import "server-only";
import { CmsError } from "./cms-model";
import { cmsEnvironment } from "./cms-store";

export const cmsPrivateHeaders = { "Cache-Control": "private, no-store, max-age=0", "X-Robots-Tag": "noindex, nofollow", "X-Content-Type-Options": "nosniff", Vary: "Cookie" };
export function cmsJson(body: object, status = 200, headers: Record<string, string> = {}) { return Response.json(body, { status, headers: { ...cmsPrivateHeaders, ...headers } }); }
export async function cmsApi(action: () => Promise<Response>) {
  try { return await action(); }
  catch (error) {
    if (error instanceof CmsError) return cmsJson({ error: error.message, ...(error.fields ? { fields: error.fields } : {}) }, error.status, error.status === 429 ? { "Retry-After": "900" } : {});
    // Never return database details, file paths, passwords or article bodies.
    return cmsJson({ error: "CMS is temporarily unavailable. Check its storage and setup." }, 503);
  }
}
export function requireCmsOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  if (!origin || (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none")) throw new CmsError(403, "Submit this request from the CMS website.");
  try {
    const submitted = new URL(origin); const actual = new URL(request.url);
    const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(submitted.hostname);
    const sameHost = submitted.host.toLowerCase() === (request.headers.get("host") || actual.host).toLowerCase();
    const configured = cmsEnvironment().env.NEXT_PUBLIC_SITE_URL;
    const configuredMatch = configured && submitted.origin === new URL(configured).origin && sameHost;
    if (submitted.origin !== origin || !["http:", "https:"].includes(submitted.protocol) || (!loopback && process.env.NODE_ENV === "production" && submitted.protocol !== "https:") || !(submitted.origin === actual.origin || (sameHost && (loopback || configuredMatch)))) throw new Error();
  } catch { throw new CmsError(403, "Submit this request from the CMS website."); }
}
export async function readCmsBytes(request: Request, max: number) {
  if (Number(request.headers.get("content-length") ?? 0) > max) throw new CmsError(413, "This request is too large.");
  const reader = request.body?.getReader(); if (!reader) throw new CmsError(400, "The request is empty.");
  const chunks: Uint8Array[] = []; let size = 0;
  while (true) {
    const { value, done } = await reader.read(); if (done) break;
    size += value.byteLength;
    if (size > max) { await reader.cancel(); throw new CmsError(413, "This request is too large."); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  return bytes;
}
export async function readCmsJson(request: Request, max = 256_000): Promise<unknown> {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) throw new CmsError(415, "Use JSON for this request.");
  const bytes = await readCmsBytes(request, max);
  try { return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)); }
  catch { throw new CmsError(400, "The JSON request could not be read."); }
}
