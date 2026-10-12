import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArticleCard, Breadcrumbs, CtaBand, Eyebrow, StructuredData } from "@/components/site-ui";
import { graph, organizationId, webPage } from "@/lib/structured-data";
import { absoluteUrl, site } from "@/content/site";
import { sharedOpenGraph } from "@/content/metadata";
import { getArticle, getArticles } from "@/lib/content";
import CopyLink from "../copy-link";
import styles from "../blog.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = true;
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connection();
  const article = await getArticle((await params).slug);
  if (!article) return {};
  return { title: article.metaTitle || article.title, description: article.metaDescription || article.excerpt, alternates: { canonical: `/blog/${article.slug}` }, openGraph: { type: "article", ...sharedOpenGraph, title: article.metaTitle || article.title, description: article.metaDescription || article.excerpt, url: `/blog/${article.slug}`, publishedTime: article.date || undefined, modifiedTime: article.updated || undefined, ...(article.thumbnail ? { images: [{ url: article.thumbnail, alt: article.thumbnailAlt || article.title }] } : {}) } };
}

export default async function ArticlePage({ params }: Props) {
  await connection();
  const article = await getArticle((await params).slug);
  if (!article) notFound();
  const related = (await getArticles()).filter((item) => item.slug !== article.slug).sort((a, b) => Number(b.categorySlug === article.categorySlug) - Number(a.categorySlug === article.categorySlug) || Number(b.service === article.service) - Number(a.service === article.service)).slice(0, 3);
  const published = article.date ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(article.date)) : null;
  const path = `/blog/${article.slug}`;
  const url = absoluteUrl(path);
  // Publication dates are calendar days in Jakarta.
  const instant = (day: string) => day ? `${day}T00:00:00+07:00` : undefined;
  const schema = graph(
    webPage(path, { name: article.metaTitle || article.title, description: article.metaDescription || article.excerpt, image: article.thumbnail, mainEntity: { "@id": `${url}#article` } }),
    {
      "@type": "BlogPosting", "@id": `${url}#article`, headline: article.title, description: article.excerpt, url, mainEntityOfPage: { "@id": `${url}#webpage` }, inLanguage: site.locale,
      author: { "@type": "Organization", "@id": organizationId, name: site.name, url: site.url }, publisher: { "@id": organizationId }, articleSection: article.category,
      datePublished: instant(article.date), dateModified: instant(article.updated || article.date), ...(article.thumbnail ? { image: absoluteUrl(article.thumbnail) } : {}),
      keywords: article.tags.join(", "), wordCount: article.words,
    },
  );
  return <>
    <StructuredData data={schema} />
    <section className="page-hero"><div className="container"><Breadcrumbs path={path} items={[{ label: "Articles", href: "/blog" },{ label: article.category, href: `/blog/category/${article.categorySlug}` }]} /><div className={styles.detailHeader}><Link href={`/blog/category/${article.categorySlug}`} className={styles.category}>{article.category}</Link><h1>{article.title}</h1><p className={styles.excerpt}>{article.excerpt}</p><div className={styles.byline}><span className={styles.author}><span className={styles.authorIcon}>w</span>Weaveward Team</span>{published && <time dateTime={article.date}>{published}</time>}<span>{article.readingMinutes} min read</span></div></div></div></section>
    <section className="section"><div className="container"><div className={styles.articleGrid}><div>
      {article.thumbnail && <div className={styles.cover}><Image src={article.thumbnail} alt={article.thumbnailAlt || article.title} fill sizes="(max-width: 900px) 100vw, 720px" unoptimized priority /></div>}
      <article className="prose" dangerouslySetInnerHTML={{ __html: article.html }} />
      <div className={styles.articleEnd}><div className={styles.tags}>{article.tags.map((tag) => <Link key={tag} href={`/blog?tag=${encodeURIComponent(tag)}`}>#{tag}</Link>)}</div><CopyLink /></div>
    </div><aside className={styles.sidebar} aria-label="Article navigation"><h2>On this page</h2><nav className={styles.toc}>{article.toc.map((item) => <a key={item.id} href={`#${item.id}`}>{item.text}</a>)}</nav><div className={styles.sidebarCta}><h3>From insight to implementation.</h3><p>Explore what these ideas could do for your team.</p><Link href={article.service ? `/services/${article.service}` : "/services"} className="text-link">Explore our services ↗</Link></div></aside></div></div></section>
    <section className="section section-soft"><div className="container"><div className={styles.relatedHeader}><div><Eyebrow>CONTINUE READING</Eyebrow><h2>A little more perspective.</h2></div><Link href="/blog" className="text-link">All insights ↗</Link></div><div className="grid-3">{related.map((item) => <ArticleCard key={item.slug} article={item} />)}</div></div></section>
    <CtaBand title="What would this look like for your business?" description="Let's turn the right ideas into a clear next step." />
  </>;
}
