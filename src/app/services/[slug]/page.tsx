import type { Metadata } from "next";
import { connection } from "next/server";
export const dynamicParams = false;
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, ArticleCard, Breadcrumbs, CtaBand, Icon, SectionHeading, StructuredData, WorkCard } from "@/components/site-ui";
import { graph, organizationId, webPage } from "@/lib/structured-data";
import { industries } from "@/content/industries";
import { processSteps } from "@/content/process";
import { getService, services } from "@/content/services";
import { absoluteUrl } from "@/content/site";
import { sharedOpenGraph } from "@/content/metadata";
import { getArticles, getCaseStudies } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) notFound();
  return {
    title: service.name,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { type: "website", ...sharedOpenGraph, title: `${service.name} | Weaveward`, description: service.summary, url: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  await connection();
  const service = getService((await params).slug);
  if (!service) notFound();
  const [studies, articles] = await Promise.all([getCaseStudies(), getArticles()]);
  const relatedStudies = studies.filter((study) => study.services.includes(service.slug)).slice(0, 3);
  const relatedArticles = articles.filter((article) => article.service === service.slug).slice(0, 6);
  const relatedIndustries = industries.filter((industry) => service.industries.includes(industry.slug));
  const path = `/services/${service.slug}`;
  const url = absoluteUrl(path);
  const structuredData = graph(
    webPage(path, { name: service.name, description: service.summary, about: { "@id": `${url}#service` }, mainEntity: { "@id": `${url}#service` } }),
    { "@type": "Service", "@id": `${url}#service`, name: service.name, serviceType: service.name, description: service.summary, url, provider: { "@id": organizationId }, areaServed: { "@type": "Country", name: "Indonesia" }, mainEntityOfPage: { "@id": `${url}#webpage` } },
    { "@type": "FAQPage", "@id": `${url}#faq`, url, mainEntity: service.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
  );
  return (
    <div className="company-page">
      <StructuredData data={structuredData} />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs path={path} items={[{ label: "Services", href: "/services" }, { label: service.name }]} />
          <div className="hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">{service.name}</p>
              <h1>{service.headline}</h1>
              <p>{service.intro}</p>
              <div className="hero-actions"><Link href={`/contact?service=${service.slug}`} className="button button-primary">Discuss your project <Arrow /></Link><Link href="#what-we-build" className="text-link">See what we build <Arrow /></Link></div>
            </div>
            <div className="hero-panel service-hero-panel">
              <span className="card-icon"><Icon name={service.icon} /></span>
              <span className="eyebrow">Built with purpose</span>
              <h2>From business need<br />to working solution.</h2>
              <div className="service-panel-list">{service.deliverables.slice(0, 3).map((item) => <div key={item.title}><span className="status-dot" /><span>{item.title}</span><Arrow /></div>)}</div>
              <p className="muted">A clear scope. A thoughtful experience. A practical path to launch.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="The starting point" title="Sound familiar?" description="The problems behind the project are where the useful work begins." />
          <div className="grid-3">{service.problems.map((problem, index) => <div key={problem.title} className="detail-card"><span className="number-label">0{index + 1}</span><h3>{problem.title}</h3><p>{problem.body}</p></div>)}</div>
        </div>
      </section>

      <section id="what-we-build" className="section section-soft">
        <div className="container">
          <SectionHeading eyebrow="What we build" title="Useful by design." description="Concrete capabilities, shaped around your workflow and the people who use it." />
          <div className="grid-2">{service.deliverables.map((deliverable) => <div className="detail-card" key={deliverable.title}><span className="card-icon"><Icon name={service.icon} /></span><h3>{deliverable.title}</h3><p>{deliverable.body}</p></div>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="The foundation" title="Technology that fits the job." description="We choose the stack around your requirements, integrations, and long-term ownership. The approach is agreed during discovery." />
          <div className="grid-3">{service.stack.map((group) => <div className="detail-card tech-group" key={group.group}><h3>{group.group}</h3><div className="stack-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div>
          <div className="industry-chips"><span className="muted">Applied across</span>{relatedIndustries.map((industry) => <Link href={`/industries/${industry.slug}`} key={industry.slug}>{industry.name}<Arrow /></Link>)}</div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionHeading eyebrow="How we work" title="No mystery between idea and launch." description="You can see the direction, review the work, and understand what comes next." />
          <div className="grid-4 process-grid">{processSteps.map((step, index) => <div className="process-card" key={step.title}><span className="number-label">0{index + 1}</span><h3>{step.title}</h3><p>{step.body}</p><p className="process-outcome">{step.outcome}</p></div>)}</div>
        </div>
      </section>

      {relatedStudies.length > 0 && <section className="section"><div className="container"><div className="section-header"><SectionHeading eyebrow="Selected work" title="See the thinking in practice." description="Explore project approaches, their scope, and their documented status." /><Link href="/work" className="text-link">All projects <Arrow /></Link></div><div className="grid-3">{relatedStudies.map((study) => <WorkCard key={study.slug} study={study} />)}</div></div></section>}

      <section className="section section-soft">
        <div className="container split-layout">
          <SectionHeading eyebrow="A few useful answers" title="Before we begin." description="Every project is different. These answers can help you prepare for the first conversation." />
          <div className="faq-list">{service.faqs.map((faq) => <details className="faq-item" key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
        </div>
      </section>

      {relatedArticles.length > 0 && <section className="section"><div className="container"><div className="section-header"><SectionHeading eyebrow="From our journal" title="A little context for your next decision." /><Link href="/blog" className="text-link">Explore insights <Arrow /></Link></div><div className="grid-3">{relatedArticles.map((article) => <ArticleCard article={article} key={article.slug} />)}</div></div></section>}
      <CtaBand title="Let's make your next step clear." description={`Tell us where ${service.name.toLowerCase()} could help your business. We will start with your needs and work from there.`} />
    </div>
  );
}
