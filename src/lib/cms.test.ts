import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { createD1CmsStore, createLocalCmsStore, type CmsDatabase } from "./cms-store";
import { cmsPublicationDate, deleteCmsArticle, getCmsArticle, listCmsArticles, listCmsOverrides, listPublishedCmsArticles, saveCmsArticle } from "./cms";
import { base64url, cmsRequestCookie, hashCmsPassword, loginCms, logoutCms, verifyCmsSession } from "./cms-auth";
import { CMS_COOKIE_NAME, CmsError, cmsMarkdownUrls, safeCmsUrl, validateCmsMarkdown } from "./cms-model";
import { requireCmsOrigin, readCmsJson } from "./cms-http";
import { GET as listRoute, POST as createRoute } from "../app/api/admin/articles/route";
import { POST as loginRoute } from "../app/api/admin/login/route";
import { PUT as updateRoute } from "../app/api/admin/articles/[id]/route";
import { GET as mediaRoute } from "../app/api/cms-media/[id]/route";
import { uploadCmsMedia } from "./cms-media";

const article = { title: "A useful engineering guide", slug: "cms-test-guide", bodyMarkdown: "## A real guide\n\nUseful engineering text with enough content for an article.", excerpt: "A practical guide to shipping useful software.", category: "Engineering", tags: ["Testing"], service: "web-apps", thumbnail: "", thumbnailAlt: "", metaTitle: "", metaDescription: "", status: "draft" as const, topicYear: 2025 };
const origin = "http://localhost:3000";
function request(url: string, method = "GET", body?: unknown, token?: string) {
  return new Request(`${origin}${url}`, { method, headers: { origin, "content-type": "application/json", ...(token ? { cookie: `${CMS_COOKIE_NAME}=${token}` } : {}) }, ...(body !== undefined ? { body: JSON.stringify(body) } : {}) });
}
async function fixture(run: (dir: string) => Promise<void>) {
  const dir = await mkdtemp(path.join(os.tmpdir(), "weaveward-cms-"));
  const previous = { dir: process.env.CMS_DATA_DIR, hash: process.env.CMS_PASSWORD_HASH, secret: process.env.CMS_SESSION_SECRET, proxy: process.env.TRUST_PROXY };
  process.env.CMS_DATA_DIR = dir; process.env.CMS_PASSWORD_HASH = await hashCmsPassword("test-only-owner-password-1234"); process.env.CMS_SESSION_SECRET = "test-only-session-secret-with-at-least-32-characters"; delete process.env.TRUST_PROXY;
  try { await run(dir); } finally {
    for (const [key, value] of Object.entries({ CMS_DATA_DIR: previous.dir, CMS_PASSWORD_HASH: previous.hash, CMS_SESSION_SECRET: previous.secret, TRUST_PROXY: previous.proxy })) { if (value === undefined) delete process.env[key]; else process.env[key] = value; }
    await rm(dir, { recursive: true, force: true });
  }
}
test("durable draft/publish, version conflicts, slug reservation, seed override and tombstone", () => fixture(async dir => {
  const store = createLocalCmsStore(dir);
  const draft = await saveCmsArticle(article, undefined, store);
  assert.equal(draft.version, 1); assert.equal(draft.publishedAt, null); assert.equal((await listPublishedCmsArticles(store)).length, 0);
  assert.equal((await getCmsArticle(draft.id, createLocalCmsStore(dir)))?.title, draft.title);
  const competing = await Promise.allSettled([saveCmsArticle({ ...draft, status: "published" }, draft.id, store), saveCmsArticle({ ...draft, title: "A competing draft update" }, draft.id, store)]);
  assert.equal(competing.filter(result => result.status === "fulfilled").length, 1);
  assert.equal((competing.find(result => result.status === "rejected") as PromiseRejectedResult).reason.status, 409);
  const published = await getCmsArticle(draft.id, store); assert.ok(published); assert.equal(published.status, "published"); assert.equal(published.date, cmsPublicationDate(published.publishedAt!)); assert.equal(published.topicYear, 2025);
  await assert.rejects(saveCmsArticle({ ...published, slug: "changed-published-url" }, published.id, store), (error: unknown) => error instanceof CmsError && error.status === 400);
  await assert.rejects(saveCmsArticle({ ...article, thumbnail: "/api/admin/session", thumbnailAlt: "Bad API image" }, undefined, store), (error: unknown) => error instanceof CmsError && error.status === 400);
  const seed = (await listCmsArticles(store)).find(item => item.id.startsWith("seed:")); assert.ok(seed);
  await assert.rejects(saveCmsArticle({ ...article, slug: seed.slug }, undefined, store), (error: unknown) => error instanceof CmsError && error.status === 409);
  const savedSeed = await saveCmsArticle({ ...seed, status: "draft" }, seed.id, store); assert.equal(savedSeed.version, 1); assert.equal(savedSeed.sourceSlug, seed.slug);
  assert.equal((await listCmsArticles(store)).filter(item => item.slug === seed.slug).length, 1);
  await assert.rejects(saveCmsArticle({ ...seed, status: "draft" }, seed.id, store), (error: unknown) => error instanceof CmsError && error.status === 409);
  await deleteCmsArticle(seed.id, savedSeed.version, store); assert.equal(await getCmsArticle(seed.id, store), null);
  const tombstone = (await listCmsOverrides(store)).find(item => item.id === seed.id); assert.equal(tombstone?.deleted, true); assert.equal(tombstone?.article, null);
  await deleteCmsArticle(published.id, published.version, store); assert.equal((await listPublishedCmsArticles(store)).length, 0);
}));
test("server authorization, signed/revocable sessions, origin and bounded bodies", () => fixture(async dir => {
  assert.equal((await listRoute(request("/api/admin/articles"))).status, 401);
  const cross = new Request(`${origin}/api/admin/login`, { method: "POST", headers: { origin: "https://attacker.example", "content-type": "application/json" }, body: JSON.stringify({ password: "test-only-owner-password-1234" }) });
  assert.equal((await loginRoute(cross)).status, 403);
  const signed = await loginCms(request("/api/admin/login", "POST"), "test-only-owner-password-1234");
  assert.ok(await verifyCmsSession(signed.token)); assert.equal(await verifyCmsSession(`${signed.token}x`), null);
  const headers = await listRoute(request("/api/admin/articles", "GET", undefined, signed.token)); assert.equal(headers.status, 200); assert.match(headers.headers.get("cache-control")!, /private, no-store/); assert.match(headers.headers.get("x-robots-tag")!, /noindex/);
  const saved = await createRoute(request("/api/admin/articles", "POST", article, signed.token)); assert.equal(saved.status, 201); const { article: draft } = await saved.json();
  const stale = await updateRoute(request(`/api/admin/articles/${draft.id}`, "PUT", { ...draft, version: 0 }, signed.token), { params: Promise.resolve({ id: draft.id }) }); assert.equal(stale.status, 409);
  assert.throws(() => requireCmsOrigin(new Request(`${origin}/api/admin/articles`, { method: "POST" })), CmsError);
  await assert.rejects(readCmsJson(request("/api/admin/login", "POST", { data: "x".repeat(5000) }), 4096), (error: unknown) => error instanceof CmsError && error.status === 413);
  const expiredPayload = base64url(new TextEncoder().encode(JSON.stringify({ id: crypto.randomUUID(), iat: 0, exp: 28_800_000 })));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(process.env.CMS_SESSION_SECRET!), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = base64url(new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(expiredPayload)))); assert.equal(await verifyCmsSession(`${expiredPayload}.${signature}`), null);
  await logoutCms(request("/api/admin/logout", "POST", {}, signed.token)); assert.equal(await verifyCmsSession(signed.token), null); assert.equal(cmsRequestCookie(request("/", "GET", undefined, signed.token)), signed.token);
  const state = await readFile(path.join(dir, "state.json"), "utf8"); assert.ok(!state.includes("test-only-owner-password")); assert.ok(!state.includes("127.0.0.1"));
}));
test("login limit persists and reserves atomically before password work", () => fixture(async dir => {
  const now = Date.now(); const reservations = await Promise.all(Array.from({ length: 12 }, () => createLocalCmsStore(dir).reserveLogin("hashed-test-client", now)));
  assert.equal(reservations.filter(Boolean).length, 5); assert.equal(await createLocalCmsStore(dir).reserveLogin("hashed-test-client", now + 1), false); assert.equal(await createLocalCmsStore(dir).reserveLogin("hashed-test-client", now + 900_001), true);
}));
test("wrong passwords cannot establish sessions and HTTP sign-in limiting is durable", () => fixture(async () => {
  for (let i = 0; i < 5; i++) { const response = await loginRoute(request("/api/admin/login", "POST", { password: "an-incorrect-test-password" })); assert.equal(response.status, 401); assert.equal(response.headers.get("set-cookie"), null); }
  const limited = await loginRoute(request("/api/admin/login", "POST", { password: "test-only-owner-password-1234" })); assert.equal(limited.status, 429); assert.equal(limited.headers.get("retry-after"), "900");
}));
test("D1 SQL implements the same CAS, tombstones, durable rate limit and BLOB persistence", async () => {
  const database = new DatabaseSync(":memory:");
  try {
    database.exec(await readFile(path.join(process.cwd(), "migrations/0002_cms.sql"), "utf8"));
    const d1: CmsDatabase = {
      prepare(sql) {
        let values: (string | number | Uint8Array | null)[] = [];
        const statement = {
          bind(...bindings: (string | number | ArrayBuffer | null)[]) { values = bindings.map(value => value instanceof ArrayBuffer ? new Uint8Array(value) : value); return statement; },
          async run() { return { meta: { changes: Number(database.prepare(sql).run(...values).changes) } }; },
          async first<T>() { const row = database.prepare(sql).get(...values); return row ? row as T : null; },
          async all<T>() { return { results: database.prepare(sql).all(...values) as T[] }; },
        };
        return statement;
      },
    };
    const store = createD1CmsStore(d1); const draft = await saveCmsArticle(article, undefined, store);
    assert.equal((await listPublishedCmsArticles(store)).length, 0);
    const results = await Promise.allSettled([saveCmsArticle({ ...draft, status: "published" }, draft.id, store), saveCmsArticle({ ...draft, title: "Competing SQL update" }, draft.id, store)]);
    assert.equal(results.filter(result => result.status === "fulfilled").length, 1); assert.equal((results.find(result => result.status === "rejected") as PromiseRejectedResult).reason.status, 409);
    const published = await getCmsArticle(draft.id, store); assert.ok(published); assert.equal((await listPublishedCmsArticles(store)).length, 1);
    await assert.rejects(saveCmsArticle(article, undefined, store), (error: unknown) => error instanceof CmsError && error.status === 409);
    const now = Date.now(); const slots = await Promise.all(Array.from({ length: 12 }, () => store.reserveLogin("sql-hashed-client", now))); assert.equal(slots.filter(Boolean).length, 5);
    for (let i = 0; i < 25; i++) assert.equal(await store.reserveLogin(`client-${i}`, now), true);
    assert.equal(await store.reserveLogin("client-over-global-limit", now), false);
    assert.equal(await store.reserveLogin("sql-hashed-client", now + 900_001), true);
    await store.createSession("sql-test-session", now + 10000); assert.equal(await store.hasSession("sql-test-session", now), true); await store.deleteSession("sql-test-session"); assert.equal(await store.hasSession("sql-test-session", now), false);
    const id = crypto.randomUUID(); await store.saveMedia({ id, bytes: new Uint8Array([137,80,78,71]), mimeType: "image/png", createdAt: new Date().toISOString() }); assert.deepEqual((await store.getMedia(id))?.bytes, new Uint8Array([137,80,78,71]));
    await deleteCmsArticle(published.id, published.version, store); assert.equal((await listCmsOverrides(store))[0].deleted, true); assert.equal((await listPublishedCmsArticles(store)).length, 0);
  } finally { database.close(); }
});
test("stored links reject active content while educational fenced code remains valid", () => {
  assert.equal(cmsPublicationDate("2026-10-11T20:00:00.000Z"), "2026-10-12");
  validateCmsMarkdown("Metadata: ordinary prose.\n\n```js\nconst example = 'javascript:alert(1)';\n<script>alert(1)</script>\n```");
  assert.throws(() => validateCmsMarkdown("[Danger](javascript:alert(1))"), CmsError);
  assert.throws(() => validateCmsMarkdown("<script>alert(1)</script>"), CmsError);
  assert.throws(() => validateCmsMarkdown('<a href="javascript:alert(1)">Danger</a>'), CmsError);
  assert.throws(() => validateCmsMarkdown("![danger](data:image/png;base64,abc)"), CmsError);
});
test("Markdown images require local paths in inline and reference forms; links and code remain useful", () => {
  for (const markdown of [
    "![Photo](https://images.example/photo.png)",
    "![Photo][Remote]\n\n[remote]: https://images.example/photo.png",
    "![Remote][]\n\n[remote]: https://images.example/photo.png",
    "![Remote]\n\n[remote]: https://images.example/photo.png",
  ]) assert.throws(() => validateCmsMarkdown(markdown), (error: unknown) => error instanceof CmsError && error.status === 400 && /Upload the image/.test(error.message));
  validateCmsMarkdown("[Official source](https://example.com/docs)\n\n[Reference source][Docs]\n\n[docs]: https://example.com/guide");
  validateCmsMarkdown("![Local cover](/brand/social.png)\n\n![Local upload][image]\n\n[image]: /api/cms-media/12345678-1234-4123-8123-123456789012");
  validateCmsMarkdown("```markdown\n![Example](https://images.example/photo.png)\n![Example][image]\n[image]: https://images.example/photo.png\n```");
  assert.deepEqual(cmsMarkdownUrls("[unused]: /api/cms-media/12345678-1234-4123-8123-123456789012\n\n```markdown\n![Example](/api/cms-media/12345678-1234-4123-8123-123456789012)\n```"), []);
  assert.deepEqual(cmsMarkdownUrls("![Image][photo]\n\n[photo]: /brand/social.png\n\n[docs]: https://example.com/unused"), ["/brand/social.png"]);
});
test("encoded spaces in HTTPS document paths remain valid without permitting URL injection", () => {
  const officialDocument = "https://peraturan.bpk.go.id/Home/Download/224884/UU%20Nomor%2027%20Tahun%202022.pdf";
  assert.equal(safeCmsUrl(officialDocument), true);
  validateCmsMarkdown(`[Official law document](${officialDocument})`);
  for (const unsafe of ["https://example.com/line%0Abreak", "https://exam%20ple.com/file.pdf", "javascript%3Aalert(1)", "javascript:alert(1)", "/files/%2e%2e/private", "/files/../private", "//outside.example/image.png", "https://example.com/raw space.pdf", "https://example.com/%5cprivate"]) assert.equal(safeCmsUrl(unsafe), false, unsafe);
  assert.equal(safeCmsUrl(officialDocument, true), false);
});
test("uploads have validated image signatures, unpublished media stays private", () => fixture(async dir => {
  const signed = await loginCms(request("/api/admin/login", "POST"), "test-only-owner-password-1234");
  const png = Uint8Array.from(Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+XhioAAAAASUVORK5CYII=", "base64"));
  const form = new FormData(); form.set("file", new File([png], "image.png", { type: "image/png" }));
  const upload = await uploadCmsMedia(new Request(`${origin}/api/admin/media`, { method: "POST", body: form }));
  assert.equal((await mediaRoute(request(upload.url), { params: Promise.resolve({ id: upload.id }) })).status, 404);
  const privateMedia = await mediaRoute(request(upload.url, "GET", undefined, signed.token), { params: Promise.resolve({ id: upload.id }) }); assert.equal(privateMedia.status, 200); assert.match(privateMedia.headers.get("cache-control")!, /private, no-store/); assert.match(privateMedia.headers.get("x-robots-tag")!, /noindex/);
  const store = createLocalCmsStore(dir); const draft = await saveCmsArticle({ ...article, thumbnail: upload.url, thumbnailAlt: "A tiny test image" }, undefined, store);
  assert.equal((await mediaRoute(request(upload.url), { params: Promise.resolve({ id: upload.id }) })).status, 404);
  const published = await saveCmsArticle({ ...draft, status: "published" }, draft.id, store);
  const publicMedia = await mediaRoute(request(upload.url), { params: Promise.resolve({ id: upload.id }) }); assert.equal(publicMedia.status, 200); assert.equal(publicMedia.headers.get("content-type"), "image/png"); assert.equal(publicMedia.headers.get("x-content-type-options"), "nosniff"); assert.equal(publicMedia.headers.get("x-robots-tag"), null); assert.equal(publicMedia.headers.get("cache-control"), "no-store");
  await saveCmsArticle({ ...published, status: "draft" }, published.id, store); assert.equal((await mediaRoute(request(upload.url), { params: Promise.resolve({ id: upload.id }) })).status, 404);
  const bad = new FormData(); bad.set("file", new File(["<svg><script>bad()</script></svg>"], "fake.png", { type: "image/png" }));
  await assert.rejects(uploadCmsMedia(new Request(`${origin}/api/admin/media`, { method: "POST", body: bad })), (error: unknown) => error instanceof CmsError && error.status === 400);
}));
test("unused definitions and fenced examples do not publish private media; actual references do", () => fixture(async dir => {
  const png = Uint8Array.from(Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+XhioAAAAASUVORK5CYII=", "base64"));
  const form = new FormData(); form.set("file", new File([png], "image.png", { type: "image/png" }));
  const upload = await uploadCmsMedia(new Request(`${origin}/api/admin/media`, { method: "POST", body: form }));
  const store = createLocalCmsStore(dir);
  const saved = await saveCmsArticle({ ...article, status: "published", bodyMarkdown: `${article.bodyMarkdown}\n\n[unused]: ${upload.url}\n\n\`\`\`markdown\n![Example](${upload.url})\n\`\`\`` }, undefined, store);
  assert.equal((await mediaRoute(request(upload.url), { params: Promise.resolve({ id: upload.id }) })).status, 404);
  const referenced = await saveCmsArticle({ ...saved, bodyMarkdown: `${article.bodyMarkdown}\n\n![Published image][photo]\n\n[photo]: ${upload.url}` }, saved.id, store);
  assert.equal((await mediaRoute(request(upload.url), { params: Promise.resolve({ id: upload.id }) })).status, 200);
  await saveCmsArticle({ ...referenced, status: "draft" }, referenced.id, store);
  assert.equal((await mediaRoute(request(upload.url), { params: Promise.resolve({ id: upload.id }) })).status, 404);
}));
