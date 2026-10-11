import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CtaBand, Eyebrow, Icon, WorkCard } from "@/components/site-ui";
import { getCaseStudies, getCaseStudy } from "@/lib/content";
import { sharedOpenGraph } from "@/content/metadata";
import styles from "../work.module.css";

const labels: Record<string, string> = { "web-apps": "Web apps", "mobile-apps": "Mobile apps", "business-systems": "Business systems", "ai-solutions": "AI solutions", "computer-vision": "Computer vision", "data-analytics-dashboards": "Data & dashboards", "it-consulting": "IT consulting", "dedicated-development-team": "Dedicated Development Team" };
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export async function generateStaticParams() { return (await getCaseStudies()).map((study) => ({ slug: study.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = await getCaseStudy((await params).slug);
  if (!study) return {};
  const sharingImage = study.sharingImage || (study.cover?.endsWith(".svg") ? undefined : study.cover);
  return { title: study.project, description: study.summary, alternates: { canonical: `/work/${study.slug}` }, openGraph: { type: "website", ...sharedOpenGraph, title: study.title, description: study.summary, url: `/work/${study.slug}`, ...(sharingImage ? { images: [{ url: sharingImage, alt: study.coverAlt || study.project }] } : {}) } };
}

export default async function WorkDetailPage({ params }: Props) {
  const study = await getCaseStudy((await params).slug);
  if (!study) notFound();
  const related = (await getCaseStudies()).filter((item) => item.slug !== study.slug).sort((a, b) => b.services.filter((service) => study.services.includes(service)).length - a.services.filter((service) => study.services.includes(service)).length).slice(0, 2);
  return <>
    <section className={`page-hero ${styles.detailHero}`}><div className="container">
      <Breadcrumbs items={[{ label: "Our work", href: "/work" }, { label: study.project }]} />
      <div className={styles.heroTop}><Eyebrow>PROJECT STUDY</Eyebrow><span className={styles.status}>{study.status}</span></div>
      <div className={styles.heroGrid}><div><h1>{study.title}</h1><p className={styles.heroDescription}>{study.summary}</p><div className={styles.serviceLinks}>{study.services.map((service) => <Link href={`/services/${service}`} key={service}>{labels[service]} ↗</Link>)}</div></div>
        <dl className={styles.facts}><div><dt>Project</dt><dd>{study.project}</dd></div><div><dt>Industry</dt><dd>{study.industrySlug ? <Link href={`/industries/${study.industrySlug}`}>{study.industry}</Link> : study.industry}</dd></div><div><dt>Client</dt><dd>{study.client}</dd></div><div><dt>Year</dt><dd>{study.year}</dd></div><div><dt>Status</dt><dd>{study.status}</dd></div></dl>
      </div>
      <figure className={styles.projectPreview}><div className={styles.visual}>{study.cover ? <Image src={study.cover} alt={study.coverAlt || `${study.project} project preview`} fill sizes="(max-width: 768px) 100vw, 1200px" unoptimized={study.cover.endsWith(".svg")} priority /> : <div className={styles.previewFallback}><Icon name={study.services.includes("ai-solutions") ? "ai" : "web"} /><h2>{study.project}</h2><p>{study.summary}</p></div>}</div>{study.cover && <figcaption className={styles.visualLabel}><span>{study.coverCaption || "Project preview"}</span><a href={study.cover} target="_blank" rel="noopener noreferrer">View larger ↗</a></figcaption>}</figure>
    </div></section>
    <section className="section"><div className="container">
      {study.results.length > 0 && <div className={styles.results}>{study.results.map((result, index) => <div className={styles.result} key={index}><strong>{result.value}</strong><p>{result.label}</p></div>)}</div>}
      <div className={styles.bodyGrid}><div><article className="prose" dangerouslySetInnerHTML={{ __html: study.html }} />
        {study.gallery.length > 0 && <section className={styles.gallery}><h2>Project assets</h2><div className={styles.galleryGrid}>{study.gallery.map((image) => <figure key={image.src}><div className={styles.galleryImage} style={{ position: "relative" }}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 100vw, 400px" /></div><figcaption>{image.caption || image.alt}{image.src.includes("synthetic") && " · Synthetic test data"}</figcaption></figure>)}</div></section>}
      </div><aside className={styles.sidebar} aria-label="Project navigation"><h2>In this study</h2><nav className={styles.toc}>{study.toc.map((item) => <a key={item.id} href={`#${item.id}`}>{item.text}</a>)}</nav><div className={styles.tech}><h2>Built with</h2><div className={styles.techTags}>{study.stack.map((item) => <span key={item}>{item}</span>)}</div></div></aside></div>
    </div></section>
    {related.length > 0 && <section className="section section-soft"><div className="container"><div className={styles.relatedHeader}><div><Eyebrow>KEEP EXPLORING</Eyebrow><h2>More work, more possibilities.</h2></div><Link href="/work" className="text-link">All projects ↗</Link></div><div className="grid-2">{related.map((item) => <WorkCard key={item.slug} study={item} />)}</div></div></section>}
    <CtaBand title="Let's put these ideas to work." description="Share a process, product, or problem you want to improve. We will work through the possibilities together." />
  </>;
}
