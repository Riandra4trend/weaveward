import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { absoluteUrl } from "@/content/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { getArticles, getCaseStudies } from "@/lib/content";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const [articles, studies] = await Promise.all([getArticles(), getCaseStudies()]);
  const paths = ["/", "/services", "/work", "/industries", "/about", "/contact", "/blog", "/privacy", "/terms", ...services.map(s => `/services/${s.slug}`), ...industries.map(i => `/industries/${i.slug}`), ...studies.map(s => `/work/${s.slug}`)];
  const entries: MetadataRoute.Sitemap = paths.map(path => ({ url: absoluteUrl(path), changeFrequency: "monthly", priority: path === "/" ? 1 : .7 }));
  return [...entries, ...articles.map(a => ({ url: absoluteUrl(`/blog/${a.slug}`), changeFrequency: "monthly" as const, priority: .5, lastModified: a.updated || a.date }))];
}
