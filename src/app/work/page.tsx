import type { Metadata } from "next";
import { Breadcrumbs, CtaBand, Eyebrow, StructuredData, WorkCard } from "@/components/site-ui";
import { graph, webPage, itemList } from "@/lib/structured-data";
import { getCaseStudies } from "@/lib/content";
import WorkBrowser from "./work-browser";
import styles from "./work.module.css";

export const metadata: Metadata = {
  title: "Our work",
  description: "Explore Weaveward's software and AI portfolio: internal prototypes, tested capabilities, implementation decisions and transparent project status.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const studies = await getCaseStudies();
  const capabilities = new Set(studies.flatMap((study) => study.services)).size;
  return <>
    <section className="page-hero"><div className="container">
      <StructuredData data={graph(webPage("/work", { type: "CollectionPage", name: String(metadata.title), description: String(metadata.description), mainEntity: itemList("/work", studies.map((study) => ({ path: `/work/${study.slug}`, name: study.project }))) }))} /><Breadcrumbs path="/work" items={[{ label: "Our work" }]} />
      <div className={styles.intro}><Eyebrow>OUR WORK</Eyebrow><h1>Explore our work.</h1><p>From coaching plans to delivery routes, every project starts with a different problem. Explore the products, the decisions behind them, and their current stage.</p></div>
      <div className={styles.countLine}><span><strong>{studies.length}</strong> project studies</span><span><strong>{capabilities}</strong> capabilities in practice</span><span>Built for real business problems</span></div>
    </div></section>
    <section className="section"><div className="container">
      <WorkBrowser items={studies.map((study) => ({ slug: study.slug, services: study.services, status: study.status, card: <WorkCard study={study} headingLevel={2} /> }))} />
      <p className={styles.disclosure}><strong>A clear view of progress.</strong> This collection includes our internal prototypes and a previous team collaboration. Each study identifies its context, implementation scope, and current stage. Interface illustrations use example data.</p>
    </div></section>
    <CtaBand title="Have a similar challenge?" description="Tell us what your team is trying to achieve. We will help identify a useful first step." />
  </>;
}
