import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, Breadcrumbs, CtaBand, Icon, SectionHeading, StructuredData } from "@/components/site-ui";
import { graph, webPage, itemList } from "@/lib/structured-data";
import { processSteps } from "@/content/process";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Weaveward's software, AI, data, and consulting services, plus dedicated development teams for ongoing monthly delivery support.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="company-page">
      <section className="page-hero">
        <div className="container">
          <StructuredData data={graph(webPage("/services", { type: "CollectionPage", name: String(metadata.title), description: String(metadata.description), mainEntity: itemList("/services", services.map((service) => ({ path: `/services/${service.slug}`, name: service.name }))) }))} /><Breadcrumbs path="/services" items={[{ label: "Services" }]} />
          <div className="hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">What we do</p>
              <h1>The right technology.<br />Built around you.</h1>
              <p>From a better customer experience to a more connected operation, we turn business needs into useful digital products.</p>
              <div className="hero-actions">
                <Link className="button button-primary" href="/contact">Discuss your project <Arrow /></Link>
                <Link className="text-link" href="/work">Explore our work <Arrow /></Link>
              </div>
            </div>
            <div className="hero-panel service-overview-panel" aria-label="Our approach">
              <span className="eyebrow">One connected approach</span>
              <div className="approach-diagram" aria-hidden="true">
                <span>Business needs</span><Arrow /><strong>Useful software</strong>
              </div>
              <p>Design, engineering, and practical AI working toward the same goal.</p>
              <div className="stack-tags"><span>Thoughtful design</span><span>Clear delivery</span><span>Built to evolve</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Our capabilities" title="Eight ways to make progress." description="Choose a starting point. We connect the right capabilities around the problem you need to solve." />
          <div className="grid-3">
            {services.map((service, index) => (
              <Link key={service.slug} className="service-card" href={`/services/${service.slug}`}>
                <div className="card-top"><span className="card-icon"><Icon name={service.icon} /></span><span className="number-label">0{index + 1}</span></div>
                <h3>{service.name}</h3>
                <p>{service.summary}</p>
                <span className="card-footer">Explore service <Arrow /></span>
              </Link>
            ))}
            <div className="service-card service-question-card">
              <span className="eyebrow">Start with the problem</span>
              <h3>Not sure which service fits?</h3>
              <p>Tell us what is getting in the way. We will help you find a practical first step.</p>
              <Link href="/contact" className="text-link">Let’s talk <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeading eyebrow="How we work" title="Clarity from the first conversation." description="A considered process, with a clear outcome at every step." />
          <div className="grid-4 process-grid">
            {processSteps.map((step, index) => <div className="process-card" key={step.title}><span className="number-label">0{index + 1}</span><h3>{step.title}</h3><p>{step.body}</p><p className="process-outcome">{step.outcome}</p></div>)}
          </div>
        </div>
      </section>
      <CtaBand title="A business problem is a good place to start." description="Bring your idea, your workflow, or the part that is not working. We will help make the next step clear." />
    </div>
  );
}
