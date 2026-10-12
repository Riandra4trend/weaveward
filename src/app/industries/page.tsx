import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, Breadcrumbs, CtaBand, Icon, SectionHeading, StructuredData } from "@/components/site-ui";
import { graph, webPage, itemList } from "@/lib/structured-data";
import { industries } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries",
  description: "Explore digital solutions for retail, logistics, insurance, manufacturing, healthcare, food and beverage, and events with Weaveward.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <div className="company-page">
      <section className="page-hero">
        <div className="container">
          <StructuredData data={graph(webPage("/industries", { type: "CollectionPage", name: String(metadata.title), description: String(metadata.description), mainEntity: itemList("/industries", industries.map((industry) => ({ path: `/industries/${industry.slug}`, name: industry.name }))) }))} /><Breadcrumbs path="/industries" items={[{ label: "Industries" }]} />
          <div className="hero-copy">
            <p className="eyebrow">Different businesses. Shared ambition.</p>
            <h1>Your industry.<br />Your way forward.</h1>
            <p>Technology works better when it understands the context. We connect our capabilities to the workflows, people, and decisions that matter in your industry.</p>
            <div className="hero-actions"><Link href="/contact" className="button button-primary">Let’s find your next step <Arrow /></Link></div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Where we can help" title="Built for the work behind your business." description="Explore common challenges and the kinds of systems we can build to address them." />
          <div className="grid-3">
            {industries.map((industry) => <Link className="service-card" key={industry.slug} href={`/industries/${industry.slug}`}><span className="card-icon"><Icon name={industry.icon} /></span><h3>{industry.name}</h3><p>{industry.summary}</p><span className="card-footer">Explore solutions <Arrow /></span></Link>)}
            <div className="service-card service-question-card"><span className="eyebrow">A different industry?</span><h3>Start a conversation.</h3><p>Your workflow matters more than a label. Tell us about the problem you are trying to solve.</p><Link href="/contact" className="text-link">Discuss your business <Arrow /></Link></div>
          </div>
        </div>
      </section>
      <CtaBand title="A better way to run the work." description="Let's look at the systems, handoffs, and experiences that could work better in your business." />
    </div>
  );
}
