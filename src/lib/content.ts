import "server-only";

import manifest from "@/content/generated.json";
import { SERVICE_SLUGS, INDUSTRY_SLUGS, type CaseStudy, type CaseStudyStatus, type IndustrySlug, type ServiceSlug } from "@/content/types";
import { site } from "@/content/site";
import { renderMarkdown } from "@/lib/markdown/render";
import { cmsPublicationDate, listCmsOverrides } from "@/lib/cms";

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  tags: string[];
  service: string;
  date: string;
  updated: string;
  words: number;
  readingMinutes: number;
  html: string;
  toc: { id: string; text: string }[];
  thumbnail?: string;
  thumbnailAlt?: string;
  metaTitle?: string;
  metaDescription?: string;
};

type Document = { filename: string; data: Record<string, unknown>; content: string };

function text(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function strings(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function slugify(value: string): string {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function date(value: unknown): string {
  const parsed = value instanceof Date ? value : new Date(text(value));
  return Number.isNaN(parsed.getTime()) ? "" : parsed.toISOString().slice(0, 10);
}

function documents(folder: "work" | "articles"): Document[] {
  return manifest[folder];
}

const localAssets = new Set<string>(manifest.assets);
// Immutable build content can be parsed once per server module. These promises
// use no request data, filesystem I/O, timers, or Next.js cache infrastructure.
let caseStudiesPromise: Promise<CaseStudy[]> | undefined;
let articlesPromise: Promise<Article[]> | undefined;

function existingAsset(value: unknown): string | undefined {
  const source = text(value);
  if (!source.startsWith("/") || source.startsWith("//") || source.includes("..")) return undefined;
  return localAssets.has(source) ? source : undefined;
}

function editorialCover(category: string): string | undefined {
  return existingAsset(`/editorial/${slugify(category)}.png`) || existingAsset("/brand/social.png");
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  return caseStudiesPromise ??= loadCaseStudies();
}

async function loadCaseStudies(): Promise<CaseStudy[]> {
  const source = documents("work");
  const studies = await Promise.all(source.map(async ({ filename, data, content }): Promise<CaseStudy> => {
    const rendered = await renderMarkdown(content, { siteUrl: site.url });
    const gallery = Array.isArray(data.gallery) ? data.gallery.map((item) => {
      const asset = existingAsset(item.src);
      return asset ? { src: asset, alt: text(item.alt, "Project image"), caption: text(item.caption) || undefined } : undefined;
    }) : [];
    const statuses: CaseStudyStatus[] = ["Production", "Pilot", "Prototype", "Research"];
    const status = text(data.status) as CaseStudyStatus;
    const industrySlug = text(data.industrySlug) as IndustrySlug;
    return {
      slug: text(data.slug, filename.replace(/\.md$/, "")),
      title: text(data.title),
      project: text(data.project, text(data.title)),
      summary: text(data.summary),
      client: text(data.client),
      industry: text(data.industry),
      industrySlug: INDUSTRY_SLUGS.includes(industrySlug) ? industrySlug : undefined,
      services: strings(data.services).filter((slug): slug is ServiceSlug => SERVICE_SLUGS.includes(slug as ServiceSlug)),
      year: typeof data.year === "number" ? data.year : 2026,
      status: statuses.includes(status) ? status : "Research",
      stack: strings(data.stack),
      cover: existingAsset(data.cover),
      coverAlt: text(data.coverAlt) || undefined,
      coverCaption: text(data.coverCaption) || undefined,
      sharingImage: existingAsset(data.sharingImage),
      gallery: gallery.filter((item): item is NonNullable<typeof item> => Boolean(item)),
      results: Array.isArray(data.results) ? data.results.map((item) => ({ value: text(item.value), label: text(item.label) })) : [],
      featured: data.featured === true,
      order: typeof data.order === "number" ? data.order : 100,
      html: rendered.html,
      toc: rendered.toc,
    };
  }));
  return studies.sort((a, b) => a.order - b.order || a.project.localeCompare(b.project));
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | undefined> {
  return (await getCaseStudies()).find((study) => study.slug === slug);
}

export async function getArticles(): Promise<Article[]> {
  const [originals, overrides] = await Promise.all([articlesPromise ??= loadArticles(), listCmsOverrides()]);
  if (!overrides.length) return originals;
  const replaced = new Set(overrides.flatMap(override => override.sourceSlug ? [override.sourceSlug] : []));
  const visible = overrides.filter(override => !override.deleted && override.article?.status === "published").map(override => override.article!);
  const published = await Promise.all(visible.map(async article => {
    const rendered = await renderMarkdown(article.bodyMarkdown, { siteUrl: site.url });
    return {
      slug: article.slug, title: article.title, excerpt: article.excerpt,
      category: article.category, categorySlug: slugify(article.category), tags: article.tags, service: article.service,
      date: article.date, updated: cmsPublicationDate(article.updatedAt), words: rendered.words, readingMinutes: rendered.readingMinutes,
      html: rendered.html, toc: rendered.toc, thumbnail: article.thumbnail || undefined,
      thumbnailAlt: article.thumbnailAlt || undefined, metaTitle: article.metaTitle || undefined,
      metaDescription: article.metaDescription || undefined,
    } satisfies Article;
  }));
  return [...originals.filter(article => !replaced.has(article.slug)), ...published].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

async function loadArticles(): Promise<Article[]> {
  const source = documents("articles");
  const knownSlugs = new Set(source.map(({ filename, data }) => text(data.slug, filename.replace(/\.md$/, ""))));
  const articles = await Promise.all(source.map(async ({ filename, data, content }): Promise<Article> => {
    // Earlier drafts reference articles that have not been written. Keep the
    // source files intact and let readers browse the available library instead.
    const linkedContent = content.replace(/\[([^\]]+)\]\(\/blog\/([a-z0-9-]+)(#[^\s)]+)?\)/g, (link, label: string, slug: string) => {
      if (knownSlugs.has(slug)) return link;
      const query = slug.replace(/-/g, " ").replace(/\b(what|is|a|an|the|to|for|and|guide|explained)\b/g, "").replace(/\s+/g, " ").trim();
      return `[${label} (browse insights)](/blog?search=${encodeURIComponent(query)})`;
    });
    const rendered = await renderMarkdown(linkedContent, { siteUrl: site.url });
    const category = text(data.category, "Insights");
    const published = date(data.date);
    return {
      slug: text(data.slug, filename.replace(/\.md$/, "")),
      title: text(data.title),
      excerpt: text(data.excerpt),
      category,
      categorySlug: slugify(category),
      tags: strings(data.tags),
      service: text(data.service),
      date: published,
      updated: date(data.updated) || published,
      words: rendered.words,
      readingMinutes: rendered.readingMinutes,
      html: rendered.html,
      toc: rendered.toc,
      thumbnail: text(data.thumbnail) === "/brand/social.png" ? editorialCover(category) : existingAsset(data.thumbnail) || editorialCover(category),
      thumbnailAlt: text(data.thumbnailAlt) || `Weaveward ${category.toLowerCase()} editorial illustration`,
      metaTitle: text(data.metaTitle) || undefined,
      metaDescription: text(data.metaDescription) || undefined,
    };
  }));
  return articles.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  return (await getArticles()).find((article) => article.slug === slug);
}
