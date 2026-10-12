import { z } from "zod";
import { SERVICE_SLUGS } from "@/content/types";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";

export const MAX_MEDIA_BYTES = 5_000_000;
export const MAX_D1_MEDIA_BYTES = 1_900_000;
export const CMS_BODY_BYTES = 256_000;
export const CMS_COOKIE_NAME = "weaveward_cms";
export const CMS_SESSION_SECONDS = 8 * 60 * 60;

export type CmsArticle = {
  id: string; version: number; title: string; slug: string; bodyMarkdown: string;
  excerpt: string; category: string; tags: string[]; service: string;
  thumbnail: string; thumbnailAlt: string; metaTitle: string; metaDescription: string;
  status: "draft" | "published"; publishedAt: string | null; updatedAt: string;
  date: string; topicYear?: number; sourceSlug?: string;
};
export type CmsOverride = {
  id: string; slug: string; sourceSlug?: string; version: number;
  deleted: boolean; updatedAt: string; article: CmsArticle | null;
};
export type CmsMedia = { id: string; mimeType: "image/png" | "image/jpeg" | "image/webp"; bytes: Uint8Array; createdAt: string };

export class CmsError extends Error {
  constructor(public status: number, message: string, public fields?: Record<string, string>) { super(message); }
}

export const articleInputSchema = z.object({
  title: z.string().trim().min(3).max(160),
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens.").min(3).max(120),
  bodyMarkdown: z.string().min(20).max(150_000),
  excerpt: z.string().trim().min(10).max(500),
  category: z.string().trim().min(2).max(80),
  tags: z.array(z.string().trim().min(1).max(50)).max(15).default([]),
  service: z.enum(["", ...SERVICE_SLUGS]).default(""),
  thumbnail: z.string().max(500).default(""),
  thumbnailAlt: z.string().trim().max(200).default(""),
  metaTitle: z.string().trim().max(160).default(""),
  metaDescription: z.string().trim().max(300).default(""),
  status: z.enum(["draft", "published"]),
  topicYear: z.number().int().min(2000).max(2100).optional(),
  version: z.number().int().nonnegative().optional(),
  id: z.string().max(150).optional(),
  sourceSlug: z.string().max(120).optional(),
});
export type CmsArticleInput = z.infer<typeof articleInputSchema>;

export function safeCmsUrl(value: string, image = false): boolean {
  if (!value) return true;
  const encoded = value.replace(/&#(?:x([\da-f]+)|(\d+));?/gi, (_, hex, dec) => String.fromCharCode(parseInt(hex || dec, hex ? 16 : 10)))
    .replace(/&colon;/gi, ":").replace(/&(tab|newline);/gi, "");
  // Spaces may be percent-encoded in legitimate document paths. Raw spaces,
  // controls and backslashes remain invalid before URL interpretation.
  if (/[\u0000-\u0020\u007f\\]/.test(encoded)) return false;
  let decoded: string;
  try { decoded = decodeURIComponent(encoded); } catch { return false; }
  if (/[\u0000-\u001f\u007f\\]/.test(decoded) || decoded.startsWith("//") || decoded.includes("..")) return false;
  if (encoded.startsWith("/") || encoded.startsWith("#")) return !decoded.includes(" ");
  if (image) return false;
  if (/^https?:\/\//i.test(encoded)) {
    try {
      const url = new URL(encoded);
      const authority = decoded.match(/^https?:\/\/([^/?#]*)/i)?.[1];
      return ["http:", "https:"].includes(url.protocol) && Boolean(url.hostname && authority && !/\s/.test(authority));
    } catch { return false; }
  }
  return /^(mailto:|tel:)/i.test(encoded) && !decoded.includes(" ");
}

type MarkdownNode = { type: string; value?: string; url?: string; identifier?: string; children?: MarkdownNode[] };
function parsedCmsMarkdown(markdown: string) {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(markdown) as MarkdownNode;
  const definitions = new Map<string, string>();
  const identifier = (value: string) => value.trim().replace(/\s+/g, " ").toLowerCase();
  function collect(node: MarkdownNode) {
    if (node.type === "definition" && node.identifier && node.url && !definitions.has(identifier(node.identifier))) definitions.set(identifier(node.identifier), node.url);
    node.children?.forEach(collect);
  }
  collect(tree);
  const url = (node: MarkdownNode) => ["imageReference", "linkReference"].includes(node.type) && node.identifier ? definitions.get(identifier(node.identifier)) : node.url;
  return { tree, url };
}
export function cmsMarkdownUrls(markdown: string) {
  const urls: string[] = [];
  const { tree, url } = parsedCmsMarkdown(markdown);
  function visit(node: MarkdownNode) {
    const target = url(node);
    if (["link", "image", "linkReference", "imageReference"].includes(node.type) && target) urls.push(target);
    node.children?.forEach(visit);
  }
  visit(tree); return urls;
}
export function validateCmsMarkdown(markdown: string) {
  const { tree, url } = parsedCmsMarkdown(markdown);
  function visit(node: MarkdownNode) {
    // Code examples remain examples. Validate actual parsed URLs and raw HTML.
    if (node.type === "html" && node.value && (/<\s*(script|iframe|object|embed|form|svg|math|style)\b/i.test(node.value) || /<[a-z][^>]*\bon\w+\s*=/i.test(node.value))) throw new CmsError(400, "Active HTML is not permitted in article Markdown.", { bodyMarkdown: "Remove scripts, embedded HTML and event handlers." });
    if (node.type === "html" && node.value) {
      for (const attribute of node.value.matchAll(/\b(?:href|src|action|formaction)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)) {
        if (!safeCmsUrl(attribute[1] ?? attribute[2] ?? attribute[3] ?? "")) throw new CmsError(400, "Unsafe URL schemes are not permitted.", { bodyMarkdown: "Remove unsafe links from raw HTML." });
      }
    }
    const imageUrl = ["image", "imageReference"].includes(node.type) ? url(node) : undefined;
    if (imageUrl && (!imageUrl.startsWith("/") || !safeCmsUrl(imageUrl, true))) throw new CmsError(400, "Upload the image or use a local site image path.", { bodyMarkdown: "External Markdown images are not supported. Upload your image and use its /api/cms-media/ URL, or use a local site image." });
    if (["link", "image", "definition"].includes(node.type) && node.url && !safeCmsUrl(node.url)) throw new CmsError(400, "Unsafe URL schemes are not permitted.", { bodyMarkdown: "Use local paths or HTTPS links." });
    node.children?.forEach(visit);
  }
  visit(tree);
}

export function parseCmsArticleInput(input: unknown): CmsArticleInput {
  const parsed = articleInputSchema.safeParse(input);
  if (!parsed.success) throw new CmsError(400, "Please check the article fields.", Object.fromEntries(parsed.error.issues.map(issue => [String(issue.path[0]), issue.message])));
  validateCmsMarkdown(parsed.data.bodyMarkdown);
  if (!safeCmsUrl(parsed.data.thumbnail, true)) throw new CmsError(400, "Use a local image or an uploaded CMS image.", { thumbnail: "Only safe local image paths are supported." });
  if (parsed.data.thumbnail && !parsed.data.thumbnailAlt) throw new CmsError(400, "Describe the thumbnail for accessibility.", { thumbnailAlt: "Add a thumbnail description." });
  return parsed.data;
}

export function validCmsId(id: string) { return /^(?:[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}|seed:[a-z0-9]+(?:-[a-z0-9]+)*)$/.test(id); }
export function validMediaId(id: string) { return /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(id); }
