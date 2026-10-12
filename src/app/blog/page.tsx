import { Suspense } from "react";
import type { Metadata } from "next";
import { ArticleCard, Breadcrumbs, CtaBand, Eyebrow } from "@/components/site-ui";
import { getArticles } from "@/lib/content";
import ArticleBrowser from "./article-browser";
import styles from "./blog.module.css";

type Query = { [key: string]: string | string[] | undefined };
export async function generateMetadata({ searchParams }: { searchParams: Promise<Query> }): Promise<Metadata> {
  const query = await searchParams;
  const filtered = ["search", "category", "tag", "service"].some((key) => typeof query[key] === "string" && Boolean((query[key] as string).trim()));
  return { title: "Insights", description: "Practical perspectives on software, AI, business systems and digital transformation, from the Weaveward team.", alternates: { canonical: "/blog" }, ...(filtered ? { robots: { index: false, follow: true } } : {}) };
}

async function Library({ searchParams }: { searchParams: Promise<Query> }) {
  const [articles, query] = await Promise.all([getArticles(), searchParams]);
  const value = (name: string) => typeof query[name] === "string" ? query[name] as string : "";
  return <ArticleBrowser key={`${value("search")}-${value("category")}-${value("tag")}-${value("service")}`} initialSearch={value("search")} initialCategory={value("category")} initialTag={value("tag")} initialService={value("service")} items={articles.map((article) => ({ slug: article.slug, title: article.title, excerpt: article.excerpt, category: article.category, categorySlug: article.categorySlug, tags: article.tags, service: article.service, card: <ArticleCard article={article} /> }))} />;
}

export default function BlogPage({ searchParams }: { searchParams: Promise<Query> }) {
  return <>
    <section className="page-hero"><div className="container"><Breadcrumbs items={[{ label: "Insights" }]} /><div className={styles.intro}><Eyebrow>WEAVEWARD INSIGHTS</Eyebrow><h1>Make your next move<br />an informed one.</h1><p>Practical thinking on software, AI, and the systems that help businesses work better. Written for the decisions you actually need to make.</p></div></div></section>
    <section className="section" id="article-library"><div className="container"><Suspense fallback={<p className="muted">Loading insights…</p>}><Library searchParams={searchParams} /></Suspense></div></section>
    <CtaBand title="An idea is a good place to start." description="If a topic here connects to a challenge in your business, let's discuss what a practical solution could look like." />
  </>;
}
