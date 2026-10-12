import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, Breadcrumbs, CtaBand, Eyebrow, Icon, StructuredData, WorkCard } from "@/components/site-ui";
import { absoluteUrl, site } from "@/content/site";
import { graph, organizationId, webPage } from "@/lib/structured-data";
import { getCaseStudies, getCaseStudy } from "@/lib/content";
import { sharedOpenGraph } from "@/content/metadata";
import styles from "../work.module.css";

const labels: Record<string, string> = { "web-apps": "Web apps", "mobile-apps": "Mobile apps", "business-systems": "Business systems", "ai-solutions": "AI solutions", "computer-vision": "Computer vision", "data-analytics-dashboards": "Data & dashboards", "it-consulting": "IT consulting", "dedicated-development-team": "Dedicated team" };
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export async function generateStaticParams() { return (await getCaseStudies()).map((study) => ({ slug: study.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = await getCaseStudy((await params).slug);
  if (!study) return {};
  const sharingImage = study.sharingImage || (study.cover?.endsWith(".svg") ? undefined : study.cover);
  return { title: study.project, description: study.summary, alternates: { canonical: `/work/${study.slug}` }, openGraph: { type: "website", ...sharedOpenGraph, title: `${study.project}: ${study.title}`, description: study.summary, url: `/work/${study.slug}`, ...(sharingImage ? { images: [{ url: sharingImage, alt: study.coverAlt || study.project }] } : {}) } };
}

export default async function WorkDetailPage({ params }: Props) {
  const study = await getCaseStudy((await params).slug);
  if (!study) notFound();
  const related = (await getCaseStudies()).filter((item) => item.slug !== study.slug).sort((a, b) => b.services.filter((service) => study.services.includes(service)).length - a.services.filter((service) => study.services.includes(service)).length).slice(0, 2);
  const landscapeGallery = study.slug === "retail-cctv-ai";
  const path = `/work/${study.slug}`;
  const url = absoluteUrl(path);
  const structuredData = graph(
    webPage(path, { name: study.project, description: study.summary, image: study.cover, mainEntity: { "@id": `${url}#creativework` } }),
    {
      "@type": "CreativeWork", "@id": `${url}#creativework`, name: study.project, headline: study.title, abstract: study.summary, description: study.summary, url, inLanguage: site.locale,
      mainEntityOfPage: { "@id": `${url}#webpage` }, dateCreated: String(study.year), creator: { "@id": organizationId }, creativeWorkStatus: study.status,
      about: { "@type": "SoftwareApplication", "@id": `${url}#software`, name: study.project, applicationCategory: "BusinessApplication" },
      ...(study.cover ? { image: absoluteUrl(study.cover) } : {}), keywords: study.stack.join(", "),
    },
  );
  return <div className="work-detail">
    <StructuredData data={structuredData} />
    <section className={`page-hero ${styles.detailHero}`}><div className="container">
      <Breadcrumbs path={path} items={[{ label: "Our work", href: "/work" }, { label: study.project }]} />
      <div className={styles.heroGrid}>
        <div className={styles.heroCopy}>
          <div className={styles.heroTop}><Eyebrow>PROJECT STUDY</Eyebrow><span className={styles.status}>{study.status}</span></div>
          <h1>{study.project}</h1>
          <p className={styles.heroHeadline}>{study.title}</p>
          <p className={styles.heroDescription}>{study.summary}</p>
          <a href="#project-story" className="text-link">Explore the build <Arrow /></a>
          <div className={styles.serviceLinks}>{study.services.map((service) => <Link href={`/services/${service}`} key={service}>{labels[service]}</Link>)}</div>
        </div>
        <figure className={styles.projectPreview}>
          <div className={styles.visual}>{study.cover ? <Image src={study.cover} alt={study.coverAlt || `${study.project} project preview`} fill sizes="(max-width: 900px) 100vw, 55vw" unoptimized loading="eager" fetchPriority="high" /> : <div className={styles.previewFallback}><Icon name={study.services.includes("ai-solutions") ? "ai" : "web"} /><h2>{study.project}</h2><p>{study.summary}</p></div>}</div>
          {study.cover && <figcaption className={styles.visualLabel}><span>{study.coverCaption || "Project preview"}</span><a href={study.cover} target="_blank" rel="noopener noreferrer">View larger <Arrow /></a></figcaption>}
        </figure>
      </div>
      <dl className={styles.facts}>
        <div><dt>Context</dt><dd>{study.client}</dd></div>
        <div><dt>Industry</dt><dd>{study.industrySlug ? <Link href={`/industries/${study.industrySlug}`}>{study.industry}</Link> : study.industry}</dd></div>
        <div><dt>Year</dt><dd>{study.year}</dd></div>
        <div><dt>Stage</dt><dd>{study.status}</dd></div>
      </dl>
    </div></section>
    <section id="project-story" className={`section ${styles.storySection}`}><div className="container">
      {study.results.length > 0 && <div className={styles.results}>{study.results.map((result, index) => <div className={styles.result} key={index}><strong>{result.value}</strong><p>{result.label}</p></div>)}</div>}
      <div className={styles.bodyGrid}>
        <div><article className="prose" dangerouslySetInnerHTML={{ __html: study.html }} />
          {study.gallery.length > 0 && <section className={`${styles.gallery} ${landscapeGallery ? styles.galleryLandscape : ""}`}>
            <h2>Inside the project</h2><p className={styles.galleryIntro}>{landscapeGallery ? "Reviewed scenes from the project's synthetic cafe simulator." : "Synthetic receipt fixtures used to exercise the review workflow."}</p>
            <div className={styles.galleryGrid}>{study.gallery.map((image) => <figure key={image.src}>
              <a href={image.src} target="_blank" rel="noopener noreferrer" className={styles.galleryImage} aria-label={`View larger: ${image.alt}`}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 100vw, 400px" /></a>
              <figcaption>{image.caption || image.alt}{image.src.includes("synthetic") && !image.caption?.toLowerCase().includes("synthetic") && " · Synthetic test data"}</figcaption>
            </figure>)}</div>
          </section>}
        </div>
        <aside className={styles.sidebar} aria-label="Project navigation"><h2>In this study</h2><nav className={styles.toc}>{study.toc.map((item) => <a key={item.id} href={`#${item.id}`}>{item.text}</a>)}</nav><div className={styles.tech}><h2>Built with</h2><div className={styles.techTags}>{study.stack.map((item) => <span key={item}>{item}</span>)}</div></div></aside>
      </div>
    </div></section>
    {related.length > 0 && <section className="section section-soft"><div className="container"><div className={styles.relatedHeader}><div><Eyebrow>KEEP EXPLORING</Eyebrow><h2>Another problem. A different approach.</h2></div><Link href="/work" className="text-link">All projects <Arrow /></Link></div><div className="grid-2">{related.map((item) => <WorkCard key={item.slug} study={item} />)}</div></div></section>}
    <CtaBand title="Let's put these ideas to work." description="Share a process, product, or problem you want to improve. We will work through the possibilities together." />
  </div>;
}
