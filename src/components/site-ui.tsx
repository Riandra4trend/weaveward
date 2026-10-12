import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import type { CaseStudy } from "@/content/types";
import type { Article } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { absoluteUrl } from "@/content/site";
export function Arrow({ className = "" }: { className?: string }) { return <svg className={`arrow ${className}`} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
export function Brand({ compact = false }: { compact?: boolean }) { return <span className="brand"><svg width="46" height="36" viewBox="0 0 60 44" fill="none" aria-hidden="true"><path d="m17 15 7 23 9-18 8 18 9-23" stroke="#0ECDEB" strokeWidth="7" strokeLinejoin="round" /><path d="m5 5 9 27 10-22 10 22L44 5" stroke="#0066FB" strokeWidth="8" strokeLinejoin="round" /></svg>{!compact && <span>weaveward<span className="brand-period">.</span></span>}</span>; }
const iconPaths: Record<string, ReactNode> = {
  web: <><rect x="3" y="4" width="26" height="23" rx="3" /><path d="M3 11h26M8 8h.01M12 8h.01M12 16l-4 4 4 4m8-8 4 4-4 4" /></>,
  mobile: <><rect x="9" y="2" width="14" height="28" rx="3" /><path d="M13 6h6m-4 20h2" /></>,
  systems: <><rect x="3" y="4" width="10" height="9" rx="2" /><rect x="19" y="19" width="10" height="9" rx="2" /><path d="M13 8h8a3 3 0 0 1 3 3v8M19 24h-8a3 3 0 0 1-3-3v-8" /></>,
  ai: <><path d="m16 3 3.5 9.5L29 16l-9.5 3.5L16 29l-3.5-9.5L3 16l9.5-3.5Z" /><path d="m26 2 .8 3.2L30 6l-3.2.8L26 10l-.8-3.2L22 6l3.2-.8Z" /></>,
  dashboard: <><rect x="3" y="3" width="26" height="26" rx="3" /><path d="M9 23v-6m7 6V9m7 14V13" /></>,
  vision: <><path d="M2 16s5-9 14-9 14 9 14 9-5 9-14 9S2 16 2 16Z" /><circle cx="16" cy="16" r="4" /></>,
  consulting: <><path d="M5 4h22v17H16l-7 7v-7H5Z" /><path d="M10 10h12m-12 5h8" /></>,
  team: <><circle cx="16" cy="9" r="4" /><circle cx="5" cy="12" r="3" /><circle cx="27" cy="12" r="3" /><path d="M9 28v-5a7 7 0 0 1 14 0v5M2 26v-5a4 4 0 0 1 5-4m23 9v-5a4 4 0 0 0-5-4" /></>,
  retail: <><path d="M4 12h24v16H4ZM2 12l4-8h20l4 8M12 28V17h8v11" /></>,
  logistics: <><path d="M2 8h17v16H2ZM19 14h7l4 6v4H19" /><circle cx="8" cy="25" r="3" /><circle cx="25" cy="25" r="3" /></>,
  insurance: <><path d="m16 3 11 4v9c0 7-11 13-11 13S5 23 5 16V7Z" /><path d="m11 16 4 4 7-8" /></>,
  manufacturing: <><path d="M3 28V15l9 5V12l9 5V4h6v24ZM8 25h1m6 0h1m6 0h1" /></>,
  healthcare: <><rect x="4" y="4" width="24" height="24" rx="5" /><path d="M16 10v12m-6-6h12" /></>,
  food: <><path d="M8 3v10m-4-10v7a4 4 0 0 0 8 0V3M8 14v15M24 3c-5 5-5 12 0 13V3Zm0 13v13" /></>,
  events: <><rect x="3" y="6" width="26" height="23" rx="3" /><path d="M3 13h26M10 3v6m12-6v6m-12 9h12m-12 5h7" /></>,
};
export function Icon({ name, className = "" }: { name: string; className?: string }) { return <svg className={`service-icon ${className}`} width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name] ?? iconPaths.consulting}</svg>; }
export function Eyebrow({ children }: { children: ReactNode }) { return <p className="eyebrow">{children}</p>; }
export function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) { return <div className="section-heading"><Eyebrow>{eyebrow}</Eyebrow><h2>{title.replaceAll("\\n", "\n")}</h2>{description && <p>{description}</p>}</div>; }
/** `path` is the current page; its URL identifies the list and the unlinked last crumb. */
export function Breadcrumbs({ path, items }: { path: string; items: { label: string; href?: string }[] }) {
  const trail = [{ label: "Home", href: "/" }, ...items.filter(item => item.href !== "/")];
  const url = absoluteUrl(path);
  return <><nav className="breadcrumbs" aria-label="Breadcrumb"><ol>{trail.map((item, i) => <li key={`${item.label}-${i}`}>{item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}</li>)}</ol></nav><StructuredData data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: trail.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.label, item: item.href ? absoluteUrl(item.href) : url })) }} /></>;
}
export function CtaBand({ title = "Your next chapter\nstarts with a conversation.", description = "An idea, a challenge, or a system that could work better. Tell us where you want to go. We’ll work out how to get there." }: { title?: string; description?: string }) { return <section className="cta-band"><div className="container cta-inner"><div><Eyebrow>Let’s connect the dots</Eyebrow><h2>{title}</h2><p>{description}</p></div><Link href="/contact" className="button button-white">Discuss your project <Arrow /></Link></div></section>; }
export function WorkCard({ study, headingLevel = 3 }: { study: CaseStudy; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return <Link href={`/work/${study.slug}`} className="work-card">
    <div className={`project-art${study.cover ? " project-art-preview" : ""}`}>
      {study.cover ? <Image src={study.cover} alt={study.coverAlt || `${study.project} project preview`} fill sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 40vw" unoptimized /> : <><span className="art-grid" /><span className="art-kicker">WEAVEWARD / {study.year}</span><span className="art-symbol"><Icon name={study.services.includes("ai-solutions") ? "ai" : "web"} /></span><span className="art-title">{study.project}</span><span className="art-label">{study.status} / {study.industry}</span></>}
    </div>
    <div className="work-card-body"><div className="card-meta"><span>{study.industry}</span><span className="status-badge">{study.status}</span></div><div className="card-heading"><Heading>{study.project}</Heading><Arrow /></div><p>{study.summary}</p></div>
  </Link>;
}
export function ArticleCard({ article }: { article: Article }) { return <Link href={`/blog/${article.slug}`} className="article-card">{article.thumbnail && <div className="article-thumb"><Image src={article.thumbnail} alt={article.thumbnailAlt ?? article.title} fill sizes="(max-width: 700px) 100vw, 33vw" unoptimized /></div>}<div className="card-meta"><span>{article.category}</span><span>{article.readingMinutes} min read</span></div><h3>{article.title}</h3><p>{article.excerpt}</p><div className="article-card-bottom"><time dateTime={article.date}>{formatDate(article.date)}</time><Arrow /></div></Link>; }
export function StructuredData({ data }: { data: Record<string, unknown> }) { return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />; }
