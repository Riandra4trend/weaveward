import "server-only";
import { cookies } from "next/headers";
import { CMS_COOKIE_NAME, CMS_SESSION_SECONDS, CmsError } from "./cms-model";
import { cmsEnvironment, cmsStore, type CmsStore } from "./cms-store";

const encoder = new TextEncoder();
export function base64url(bytes: Uint8Array) { return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
function decode64(value: string): Uint8Array<ArrayBuffer> {
  if (!/^[\w-]+$/.test(value)) throw new Error("Invalid encoding");
  return Uint8Array.from(atob(value.replace(/-/g, "+").replace(/_/g, "/")), char => char.charCodeAt(0));
}
function passwordParts(hash: string) {
  const match = /^pbkdf2-sha256\$(100000)\$([\w-]+)\$([\w-]+)$/.exec(hash);
  if (!match) return null;
  try { const salt = decode64(match[2]); const expected = decode64(match[3]); return salt.length === 16 && expected.length === 32 ? { iterations: Number(match[1]), salt, expected } : null; }
  catch { return null; }
}
export function cmsAuthConfigured() {
  const { env } = cmsEnvironment();
  return Boolean(env.CMS_PASSWORD_HASH && passwordParts(env.CMS_PASSWORD_HASH) && env.CMS_SESSION_SECRET && env.CMS_SESSION_SECRET.length >= 32);
}
function authConfiguration() {
  const { env } = cmsEnvironment();
  const parts = env.CMS_PASSWORD_HASH ? passwordParts(env.CMS_PASSWORD_HASH) : null;
  if (!parts || !env.CMS_SESSION_SECRET || env.CMS_SESSION_SECRET.length < 32) throw new CmsError(503, "CMS is not configured. Run the owner setup before signing in.");
  return { parts, secret: env.CMS_SESSION_SECRET };
}
export async function hashCmsPassword(password: string, salt = crypto.getRandomValues(new Uint8Array(16))) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const digest = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: salt.slice().buffer, iterations: 100_000 }, key, 256));
  return `pbkdf2-sha256$100000$${base64url(salt)}$${base64url(digest)}`;
}
async function validPassword(password: string) {
  const { parts } = authConfiguration();
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const digest = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: parts.salt, iterations: parts.iterations }, key, 256));
  let difference = 0; for (let i = 0; i < digest.length; i++) difference |= digest[i] ^ parts.expected[i];
  return difference === 0;
}
async function hmacKey(secret: string) { return crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]); }
type Session = { id: string; exp: number; iat: number };
export async function verifyCmsSession(token: string | undefined, store: CmsStore = cmsStore()): Promise<Session | null> {
  if (!token || token.length > 2048 || !cmsAuthConfigured()) return null;
  const { secret } = authConfiguration();
  const pieces = token.split("."); if (pieces.length !== 2) return null;
  let session: Session;
  try {
    if (!await crypto.subtle.verify("HMAC", await hmacKey(secret), decode64(pieces[1]), encoder.encode(pieces[0]))) return null;
    session = JSON.parse(new TextDecoder().decode(decode64(pieces[0]))) as Session;
    const now = Date.now();
    if (typeof session.id !== "string" || !/^[a-f0-9-]{36}$/.test(session.id) || !Number.isSafeInteger(session.exp) || !Number.isSafeInteger(session.iat) || session.exp <= now || session.iat > now || session.exp - session.iat !== CMS_SESSION_SECONDS * 1000) return null;
  } catch { return null; }
  return await store.hasSession(session.id, Date.now()) ? session : null;
}
export function cmsRequestCookie(request: Request) {
  return request.headers.get("cookie")?.split(";").map(value => value.trim()).find(value => value.startsWith(`${CMS_COOKIE_NAME}=`))?.slice(CMS_COOKIE_NAME.length + 1);
}
export async function requireCmsAuth(request: Request) {
  authConfiguration();
  const session = await verifyCmsSession(cmsRequestCookie(request));
  if (!session) throw new CmsError(401, "Sign in to manage articles.");
  return session;
}
export async function getAdminState(): Promise<{ configured: boolean; authenticated: boolean }> {
  const configured = cmsAuthConfigured();
  if (!configured) return { configured: false, authenticated: false };
  const cookie = (await cookies()).get(CMS_COOKIE_NAME)?.value;
  return { configured, authenticated: Boolean(await verifyCmsSession(cookie)) };
}
export async function loginCms(request: Request, password: string, store: CmsStore = cmsStore()) {
  const { secret } = authConfiguration();
  const { cloudflare, env } = cmsEnvironment();
  const trustedIp = cloudflare ? request.headers.get("cf-connecting-ip")?.trim() : env.TRUST_PROXY === "true" ? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() : undefined;
  if (cloudflare && !trustedIp) throw new CmsError(503, "The trusted client address is unavailable.");
  const ipHash = base64url(new Uint8Array(await crypto.subtle.sign("HMAC", await hmacKey(secret), encoder.encode(trustedIp || "local"))));
  if (!await store.reserveLogin(ipHash, Date.now())) throw new CmsError(429, "Too many sign-in attempts. Try again in 15 minutes.");
  if (!await validPassword(password)) throw new CmsError(401, "Incorrect password.");
  const now = Date.now(); const session: Session = { id: crypto.randomUUID(), iat: now, exp: now + CMS_SESSION_SECONDS * 1000 };
  const payload = base64url(encoder.encode(JSON.stringify(session)));
  const signature = base64url(new Uint8Array(await crypto.subtle.sign("HMAC", await hmacKey(secret), encoder.encode(payload))));
  await store.createSession(session.id, session.exp);
  return { token: `${payload}.${signature}`, expiresAt: new Date(session.exp).toISOString() };
}
export function cmsCookieHeader(token: string, clear = false) {
  return `${CMS_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${clear ? 0 : CMS_SESSION_SECONDS}${process.env.NODE_ENV === "production" ? "; Secure" : ""}`;
}
export async function logoutCms(request: Request) {
  const session = await verifyCmsSession(cmsRequestCookie(request));
  if (session) await cmsStore().deleteSession(session.id);
}
