import type { Metadata } from "next";
import { Breadcrumbs, CtaBand, Eyebrow, WorkCard } from "@/components/site-ui";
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
      <Breadcrumbs items={[{ label: "Our work" }]} />
      <div className={styles.intro}><Eyebrow>OUR WORK</Eyebrow><h1>Ideas made tangible.</h1><p>Explore the systems we build, the decisions behind them, and what we have tested. Practical work across software, AI, and computer vision.</p></div>
      <div className={styles.countLine}><span><strong>{studies.length}</strong> project studies</span><span><strong>{capabilities}</strong> capabilities in practice</span><span>Built for real business problems</span></div>
    </div></section>
    <section className="section"><div className="container">
      <WorkBrowser items={studies.map((study) => ({ slug: study.slug, services: study.services, status: study.status, card: <WorkCard study={study} /> }))} />
      <p className={styles.disclosure}><strong>A clear view of progress.</strong> This collection includes our internal prototypes and a previous team collaboration. Each study identifies its context, implementation scope, and current stage. Interface illustrations use example data.</p>
    </div></section>
    <CtaBand title="Have a similar challenge?" description="Tell us what your team is trying to achieve. We will help identify a useful first step." />
  </>;
}
