import type { Metadata } from "next";
export const dynamicParams = false;
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, Breadcrumbs, CtaBand, Icon, SectionHeading, StructuredData, WorkCard } from "@/components/site-ui";
import { graph, webPage } from "@/lib/structured-data";
import { getIndustry, industries } from "@/content/industries";
import { getService } from "@/content/services";
import { getCaseStudies } from "@/lib/content";
import { sharedOpenGraph } from "@/content/metadata";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = getIndustry((await params).slug);
  if (!industry) notFound();
  return {
    title: `${industry.name} Solutions`,
    description: industry.summary,
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: { type: "website", ...sharedOpenGraph, title: `${industry.name} Solutions | Weaveward`, description: industry.summary, url: `/industries/${industry.slug}` },
  };
}

export default async function IndustryPage({ params }: Props) {
  const industry = getIndustry((await params).slug);
  if (!industry) notFound();
  const relatedStudies = (await getCaseStudies()).filter((study) => study.industrySlug === industry.slug).slice(0, 3);
  return (
    <div className="company-page">
      <StructuredData data={graph(webPage(`/industries/${industry.slug}`, { name: `${industry.name} Solutions`, description: industry.summary, about: { "@type": "Thing", name: industry.name, description: industry.intro } }))} />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs path={`/industries/${industry.slug}`} items={[{ label: "Industries", href: "/industries" }, { label: industry.name }]} />
          <div className="hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">Solutions for {industry.name.toLowerCase()}</p>
              <h1>{industry.headline}</h1>
              <p>{industry.intro}</p>
              <div className="hero-actions"><Link href={`/contact?industry=${industry.slug}`} className="button button-primary">Book a consultation <Arrow /></Link><Link href="#industry-solutions" className="text-link">Explore solutions <Arrow /></Link></div>
            </div>
            <div className="hero-panel service-hero-panel">
              <span className="card-icon"><Icon name={industry.icon} /></span>
              <span className="eyebrow">Understand. Connect. Improve.</span>
              <h2>A clearer view.<br />A smoother workflow.</h2>
              <p>Purpose-built tools for the people and processes behind {industry.name.toLowerCase()}.</p>
              <div className="stack-tags">{industry.services.map((slug) => <span key={slug}>{getService(slug)?.name}</span>)}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="The day-to-day challenges" title="Every friction point is an opportunity." description="We start by understanding where the current workflow makes things harder than they need to be." />
          <div className="grid-3">{industry.problems.map((problem, index) => <div className="detail-card" key={problem.title}><span className="number-label">0{index + 1}</span><h3>{problem.title}</h3><p>{problem.body}</p></div>)}</div>
        </div>
      </section>

      <section id="industry-solutions" className="section section-soft">
        <div className="container">
          <SectionHeading eyebrow="How we can help" title="Connected solutions. Practical progress." description="A starting point for the conversation, shaped further around your requirements and existing systems." />
          <div className="grid-2">{industry.solutions.map((solution) => <div className="detail-card" key={solution.title}><span className="card-icon"><Icon name={getService(solution.service)?.icon ?? "systems"} /></span><h3>{solution.title}</h3><p>{solution.body}</p><Link className="text-link" href={`/services/${solution.service}`}>{getService(solution.service)?.name}<Arrow /></Link></div>)}</div>
        </div>
      </section>

      {relatedStudies.length > 0 && <section className="section"><div className="container"><div className="section-header"><SectionHeading eyebrow="Relevant work" title="The approach, in practice." description="Explore the scope, implementation, and documented status of related projects." /><Link className="text-link" href="/work">View all work <Arrow /></Link></div><div className="grid-3">{relatedStudies.map((study) => <WorkCard study={study} key={study.slug} />)}</div></div></section>}

      <section className="section">
        <div className="container split-layout">
          <SectionHeading eyebrow="Start with the workflow" title="You know your business. We listen." description="Before proposing a solution, we map the process, understand the people involved, and agree on the outcome that matters." />
          <div className="detail-card"><h3>A useful first conversation</h3><ul className="plain-list"><li>What is difficult or time-consuming today?</li><li>Who uses the process, and what do they need?</li><li>Which systems and data are already in place?</li><li>What would a useful first improvement look like?</li></ul><Link href="/contact" className="text-link">Bring your challenge <Arrow /></Link></div>
        </div>
      </section>
      <CtaBand title={`A better next step for your ${industry.name.toLowerCase()} business.`} description="Tell us what you want to improve. We will help connect the problem to a practical plan." />
    </div>
  );
}
