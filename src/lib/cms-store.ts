import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { CmsError, type CmsMedia, type CmsOverride } from "./cms-model";

type Statement = {
  bind(...values: (string | number | ArrayBuffer | null)[]): Statement;
  run(): Promise<{ meta: { changes?: number } }>;
  first<T>(): Promise<T | null>;
  all<T>(): Promise<{ results: T[] }>;
};
export type CmsDatabase = { prepare(sql: string): Statement };
export type CmsEnvironment = { LEADS_DB?: CmsDatabase; CMS_PASSWORD_HASH?: string; CMS_SESSION_SECRET?: string; NEXT_PUBLIC_SITE_URL?: string; TRUST_PROXY?: string };
export function cmsEnvironment(): { cloudflare: boolean; env: CmsEnvironment } {
  try { return { cloudflare: true, env: getCloudflareContext().env as CmsEnvironment }; }
  catch {
    if (typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers") throw new CmsError(503, "CMS runtime is unavailable.");
    return { cloudflare: false, env: process.env as CmsEnvironment };
  }
}
export type CmsStore = {
  list(): Promise<CmsOverride[]>;
  save(record: CmsOverride, expectedVersion: number): Promise<void>;
  reserveLogin(ipHash: string, now: number): Promise<boolean>;
  createSession(id: string, expiresAt: number): Promise<void>;
  hasSession(id: string, now: number): Promise<boolean>;
  deleteSession(id: string): Promise<void>;
  saveMedia(media: CmsMedia): Promise<void>;
  getMedia(id: string): Promise<CmsMedia | null>;
};
type LocalState = { records: Record<string, CmsOverride>; sessions: Record<string, number>; attempts: { ipHash: string; time: number }[]; media: Record<string, Omit<CmsMedia, "bytes">> };
const emptyState = (): LocalState => ({ records: {}, sessions: {}, attempts: [], media: {} });
// App Router can evaluate this module separately in its RSC and route graphs.
// Share only the private queue registry across those copies (and dev reloads).
const localQueueKey = Symbol.for("weaveward.cms.private.local-queues");
const queueGlobal = globalThis as typeof globalThis & { [localQueueKey]?: Map<string, Promise<unknown>> };
if (!queueGlobal[localQueueKey]) Object.defineProperty(queueGlobal, localQueueKey, { value: new Map<string, Promise<unknown>>(), enumerable: false });
const localQueues = queueGlobal[localQueueKey]!;

/** Atomic file replacement + one queue per directory; one Node process only. */
export function createLocalCmsStore(directory: string): CmsStore {
  async function transaction<T>(mutate: (state: LocalState) => Promise<T> | T, write = true): Promise<T> {
    const operation = (localQueues.get(directory) ?? Promise.resolve()).then(async () => {
      const fs = await import("node:fs/promises");
      const path = await import("node:path");
      await fs.mkdir(directory, { recursive: true, mode: 0o700 });
      const filename = path.join(directory, "state.json");
      let state: LocalState;
      try { state = JSON.parse(await fs.readFile(/* turbopackIgnore: true */ filename, "utf8")) as LocalState; }
      catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw new CmsError(503, "CMS storage could not be read.");
        state = emptyState();
      }
      if (!state.records || !state.sessions || !Array.isArray(state.attempts) || !state.media) throw new CmsError(503, "CMS storage is invalid.");
      const result = await mutate(state);
      if (write) {
        const temporary = path.join(directory, `${crypto.randomUUID()}.tmp`);
        await fs.writeFile(temporary, JSON.stringify(state), { flag: "wx", mode: 0o600 });
        await fs.rename(temporary, filename);
      }
      return result;
    });
    localQueues.set(directory, operation.catch(() => undefined));
    return operation;
  }
  return {
    list: () => transaction(state => Object.values(state.records), false),
    save: (record, expectedVersion) => transaction(state => {
      const current = state.records[record.id];
      if ((current?.version ?? 0) !== expectedVersion || (current && current.deleted)) throw new CmsError(409, "This article has changed. Reload it before saving.");
      if (!record.deleted && Object.values(state.records).some(other => !other.deleted && other.id !== record.id && other.slug === record.slug)) throw new CmsError(409, "That article slug is already in use.");
      state.records[record.id] = record;
    }),
    reserveLogin: (ipHash, now) => transaction(state => {
      state.attempts = state.attempts.filter(attempt => attempt.time > now - 900_000);
      if (state.attempts.length >= 30 || state.attempts.filter(attempt => attempt.ipHash === ipHash).length >= 5) return false;
      state.attempts.push({ ipHash, time: now }); return true;
    }),
    createSession: (id, expiresAt) => transaction(state => {
      const now = Date.now();
      state.sessions = Object.fromEntries(Object.entries(state.sessions).filter(([, expiry]) => expiry > now));
      state.sessions[id] = expiresAt;
    }),
    hasSession: (id, now) => transaction(state => (state.sessions[id] ?? 0) > now, false),
    deleteSession: id => transaction(state => { delete state.sessions[id]; }),
    saveMedia: media => transaction(async state => {
      const fs = await import("node:fs/promises"); const path = await import("node:path");
      const folder = path.join(directory, "media"); await fs.mkdir(folder, { recursive: true, mode: 0o700 });
      await fs.writeFile(path.join(folder, media.id), media.bytes, { flag: "wx", mode: 0o600 });
      state.media[media.id] = { id: media.id, mimeType: media.mimeType, createdAt: media.createdAt };
    }),
    getMedia: id => transaction(async state => {
      const metadata = state.media[id]; if (!metadata) return null;
      const fs = await import("node:fs/promises"); const path = await import("node:path");
      return { ...metadata, bytes: new Uint8Array(await fs.readFile(/* turbopackIgnore: true */ path.join(/* turbopackIgnore: true */ directory, "media", id))) };
    }, false),
  };
}

export function createD1CmsStore(db: CmsDatabase): CmsStore {
  return {
    async list() { return (await db.prepare("SELECT payload_json FROM cms_articles").all<{ payload_json: string }>()).results.map(row => JSON.parse(row.payload_json) as CmsOverride); },
    async save(record, expectedVersion) {
      try {
        const result = expectedVersion === 0
          ? await db.prepare("INSERT INTO cms_articles (id,slug,source_slug,version,deleted,updated_at,payload_json) VALUES (?,?,?,?,?,?,?)").bind(record.id, record.slug, record.sourceSlug ?? null, record.version, Number(record.deleted), record.updatedAt, JSON.stringify(record)).run()
          : await db.prepare("UPDATE cms_articles SET slug=?,version=?,deleted=?,updated_at=?,payload_json=? WHERE id=? AND version=? AND deleted=0").bind(record.slug, record.version, Number(record.deleted), record.updatedAt, JSON.stringify(record), record.id, expectedVersion).run();
        if (result.meta.changes !== 1) throw new CmsError(409, "This article has changed. Reload it before saving.");
      } catch (error) {
        if (error instanceof CmsError) throw error;
        if (/UNIQUE constraint|PRIMARY KEY/i.test(String(error))) throw new CmsError(409, "That article or slug already exists. Reload before saving.");
        throw new CmsError(503, "CMS storage is unavailable. Check the database migration.");
      }
    },
    async reserveLogin(ipHash, now) {
      await db.prepare("DELETE FROM cms_login_attempts WHERE created_at <= ?").bind(now - 900_000).run();
      const result = await db.prepare(`INSERT INTO cms_login_attempts (id,ip_hash,created_at) SELECT ?,?,?
        WHERE (SELECT COUNT(*) FROM cms_login_attempts WHERE created_at > ?) < 30
        AND (SELECT COUNT(*) FROM cms_login_attempts WHERE ip_hash=? AND created_at > ?) < 5`).bind(crypto.randomUUID(), ipHash, now, now - 900_000, ipHash, now - 900_000).run();
      return result.meta.changes === 1;
    },
    async createSession(id, expiresAt) {
      await db.prepare("DELETE FROM cms_sessions WHERE expires_at <= ?").bind(Date.now()).run();
      await db.prepare("INSERT INTO cms_sessions (id,expires_at) VALUES (?,?)").bind(id, expiresAt).run();
    },
    async hasSession(id, now) { return Boolean(await db.prepare("SELECT id FROM cms_sessions WHERE id=? AND expires_at > ?").bind(id, now).first()); },
    async deleteSession(id) { await db.prepare("DELETE FROM cms_sessions WHERE id=?").bind(id).run(); },
    async saveMedia(media) { await db.prepare("INSERT INTO cms_media (id,mime_type,created_at,bytes) VALUES (?,?,?,?)").bind(media.id, media.mimeType, media.createdAt, media.bytes.slice().buffer as ArrayBuffer).run(); },
    async getMedia(id) {
      const row = await db.prepare("SELECT id,mime_type,created_at,bytes FROM cms_media WHERE id=?").bind(id).first<{ id: string; mime_type: CmsMedia["mimeType"]; created_at: string; bytes: number[] | ArrayBuffer }>();
      return row ? { id: row.id, mimeType: row.mime_type, createdAt: row.created_at, bytes: new Uint8Array(row.bytes) } : null;
    },
  };
}
export function cmsStore(): CmsStore {
  const { env, cloudflare } = cmsEnvironment();
  if (env.LEADS_DB) return createD1CmsStore(env.LEADS_DB);
  if (cloudflare) throw new CmsError(503, "CMS database is not configured.");
  return createLocalCmsStore(process.env.CMS_DATA_DIR || `${process.cwd()}/.data/cms`);
}
