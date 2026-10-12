import "server-only";
import manifest from "@/content/generated.json";
import { CmsError, parseCmsArticleInput, validCmsId, validMediaId, type CmsArticle, type CmsOverride } from "./cms-model";
import { cmsStore, type CmsStore } from "./cms-store";
export type { CmsArticle, CmsOverride } from "./cms-model";
export { MAX_MEDIA_BYTES, MAX_D1_MEDIA_BYTES } from "./cms-model";

function text(value: unknown) { return typeof value === "string" ? value : ""; }
export function cmsPublicationDate(instant: string) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date(instant));
  const part = (type: string) => parts.find(item => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}
function seedThumbnail(data: Record<string, unknown>) {
  const raw = text(data.thumbnail); const category = text(data.category);
  const editorial = `/editorial/${category.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.png`;
  if (raw && raw !== "/brand/social.png" && (manifest.assets as string[]).includes(raw)) return { src: raw, alt: text(data.thumbnailAlt) || `${text(data.title)} illustration` };
  return { src: (manifest.assets as string[]).includes(editorial) ? editorial : "/brand/social.png", alt: `${category || "Weaveward"} illustration` };
}
function seeds(): CmsArticle[] {
  return manifest.articles.map(({ data, content }) => {
    const slug = text(data.slug); const date = text(data.date).slice(0, 10);
    const thumbnail = seedThumbnail(data as Record<string, unknown>);
    return {
      id: `seed:${slug}`, sourceSlug: slug, version: 0,
      title: text(data.title), slug, bodyMarkdown: content, excerpt: text(data.excerpt), category: text(data.category),
      tags: Array.isArray(data.tags) ? data.tags.filter((tag): tag is string => typeof tag === "string") : [],
      service: text(data.service), thumbnail: thumbnail.src, thumbnailAlt: thumbnail.alt,
      metaTitle: text((data as Record<string, unknown>).metaTitle), metaDescription: text((data as Record<string, unknown>).metaDescription),
      status: "published", publishedAt: date ? `${date}T00:00:00.000Z` : null, date, updatedAt: date ? `${date}T00:00:00.000Z` : "",
      ...(typeof (data as Record<string, unknown>).topicYear === "number" ? { topicYear: Number((data as Record<string, unknown>).topicYear) } : {}),
    };
  });
}
export async function listCmsOverrides(store: CmsStore = cmsStore()): Promise<CmsOverride[]> { return store.list(); }
export async function listPublishedCmsArticles(store: CmsStore = cmsStore()): Promise<CmsArticle[]> {
  return (await store.list()).flatMap(record => !record.deleted && record.article?.status === "published" ? [record.article] : []);
}
export async function listCmsArticles(store: CmsStore = cmsStore()): Promise<CmsArticle[]> {
  const records = await store.list();
  const sources = new Set(records.flatMap(record => record.sourceSlug ? [record.sourceSlug] : []));
  return [...seeds().filter(seed => !sources.has(seed.slug)), ...records.flatMap(record => !record.deleted && record.article ? [record.article] : [])]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.title.localeCompare(b.title));
}
export async function getCmsArticle(id: string, store: CmsStore = cmsStore()): Promise<CmsArticle | null> {
  if (!validCmsId(id)) throw new CmsError(400, "Invalid article identifier.");
  const record = (await store.list()).find(item => item.id === id);
  if (record) return record.deleted ? null : record.article;
  return seeds().find(seed => seed.id === id) ?? null;
}
export async function saveCmsArticle(input: unknown, id?: string, store: CmsStore = cmsStore()): Promise<CmsArticle> {
  const fields = parseCmsArticleInput(input);
  if (fields.thumbnail) {
    const mediaId = fields.thumbnail.startsWith("/api/cms-media/") ? fields.thumbnail.slice("/api/cms-media/".length) : "";
    const staticImage = /\.(?:png|jpe?g|webp|avif|svg)$/i.test(fields.thumbnail) && (manifest.assets as string[]).includes(fields.thumbnail);
    if (!staticImage && !(validMediaId(mediaId) && await store.getMedia(mediaId))) throw new CmsError(400, "Choose an existing site image or upload an image first.", { thumbnail: "This image is not available in the site assets or CMS uploads." });
  }
  if (id && !validCmsId(id)) throw new CmsError(400, "Invalid article identifier.");
  if (fields.id && id && fields.id !== id) throw new CmsError(400, "Article identifiers do not match.");
  // POST may carry a recognized seed ID. New article IDs always come from the server.
  const requestedId = id || (fields.id?.startsWith("seed:") ? fields.id : undefined);
  if (!id && fields.id && !fields.id.startsWith("seed:")) throw new CmsError(400, "Create a new article without an identifier.");
  const existing = requestedId ? await getCmsArticle(requestedId, store) : null;
  if (requestedId && !existing) throw new CmsError(404, "Article not found.");
  const expectedVersion = existing?.version ?? 0;
  if (existing && fields.version !== expectedVersion) throw new CmsError(409, "This article has changed. Reload it before saving.");
  if (!existing && fields.version !== undefined && fields.version !== 0) throw new CmsError(409, "A new article must start at version zero.");
  const sourceSlug = existing?.sourceSlug;
  if (existing && (sourceSlug || existing.publishedAt) && fields.slug !== existing.slug) throw new CmsError(400, "Published article slugs cannot change. Create a separate article for a new URL.", { slug: "This URL is fixed after publication." });
  if (seeds().some(seed => seed.slug === fields.slug && seed.slug !== sourceSlug)) throw new CmsError(409, "That slug belongs to an existing article. Open that article to edit it.");
  const now = new Date().toISOString();
  const publishedAt = existing?.publishedAt ?? (fields.status === "published" ? now : null);
  const article: CmsArticle = {
    id: existing?.id ?? crypto.randomUUID(), version: expectedVersion + 1,
    title: fields.title, slug: fields.slug, bodyMarkdown: fields.bodyMarkdown, excerpt: fields.excerpt, category: fields.category,
    tags: [...new Set(fields.tags)], service: fields.service, thumbnail: fields.thumbnail, thumbnailAlt: fields.thumbnailAlt,
    metaTitle: fields.metaTitle, metaDescription: fields.metaDescription, status: fields.status,
    publishedAt, updatedAt: now, date: existing?.publishedAt ? existing.date : cmsPublicationDate(publishedAt ?? now),
    ...(fields.topicYear ? { topicYear: fields.topicYear } : {}), ...(sourceSlug ? { sourceSlug } : {}),
  };
  await store.save({ id: article.id, slug: article.slug, sourceSlug, version: article.version, deleted: false, updatedAt: now, article }, expectedVersion);
  return article;
}
export async function deleteCmsArticle(id: string, version: unknown, store: CmsStore = cmsStore()) {
  if (!Number.isInteger(version) || Number(version) < 0) throw new CmsError(400, "Supply the article version before deleting.");
  const article = await getCmsArticle(id, store); if (!article) throw new CmsError(404, "Article not found.");
  if (version !== article.version) throw new CmsError(409, "This article has changed. Reload it before deleting.");
  await store.save({ id, slug: article.slug, sourceSlug: article.sourceSlug, version: article.version + 1, deleted: true, updatedAt: new Date().toISOString(), article: null }, article.version);
}
