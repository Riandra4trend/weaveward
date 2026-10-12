import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, Breadcrumbs, CtaBand, SectionHeading, StructuredData } from "@/components/site-ui";
import { graph, webPage, organizationId } from "@/lib/structured-data";
import { TechGrid } from "@/components/tech-grid";
import { processSteps } from "@/content/process";

export const metadata: Metadata = {
  title: "About Weaveward",
  description: "Meet Weaveward's approach to software and AI: thoughtful design, practical engineering, and connected solutions around the way your business runs.",
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Understand before building", body: "The best starting point is the work itself. We listen to your team, map the workflow, and clarify the problem before proposing a solution." },
  { title: "Make complexity feel clear", body: "A useful product turns complex systems into understandable experiences. We care about the details that help people use software with confidence." },
  { title: "Build with purpose", body: "Every feature and technology choice should serve an agreed need. We keep tradeoffs visible and focus the work on what will be useful." },
  { title: "Work in the open", body: "Clear scope, regular reviews, and honest communication help everyone understand the direction, the progress, and the decisions still ahead." },
];

export default function AboutPage() {
  return (
    <div className="company-page">
      <section className="page-hero">
        <div className="container">
          <StructuredData data={graph(webPage("/about", { type: "AboutPage", name: String(metadata.title), description: String(metadata.description), about: { "@id": organizationId } }))} /><Breadcrumbs path="/about" items={[{ label: "About" }]} />
          <div className="hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">About Weaveward</p>
              <h1>Good things happen<br />when things connect.</h1>
              <p>Weaveward is an IT services company building software and AI around the way businesses run. We connect design, engineering, and business understanding to make technology useful.</p>
              <div className="hero-actions"><Link href="/contact" className="button button-primary">Let’s get to know your business <Arrow /></Link></div>
            </div>
            <div className="hero-panel about-manifesto">
              <span className="eyebrow">The idea behind the name</span>
              <h2>Different threads.<br />One direction.</h2>
              <p>People, processes, and technology work better when they fit together. That is the thread running through our approach.</p>
              <div className="stack-tags"><span>Design</span><span>Engineering</span><span>Business</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-layout">
          <SectionHeading eyebrow="Our perspective" title="Technology should help the business do its work." />
          <div className="prose">
            <p>Business needs rarely fit neatly into a single tool. A customer experience connects to an internal workflow. A dashboard depends on reliable data. An AI application needs an interface, a process, and a way to review its output.</p>
            <p>Weaveward brings those parts together. Our services span web applications, mobile applications, business systems, AI, data analytics, computer vision, and IT consulting.</p>
            <p>Whether you are exploring an idea or improving an established operation, we start with what needs to work better. Then we design a practical way forward, with clear scope and room to evolve.</p>
            <Link href="/services" className="text-link">Explore our capabilities <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeading eyebrow="What guides us" title="A considered way to build." description="The principles we bring to the conversation, the design, and the code." />
          <div className="grid-2">{values.map((value, index) => <div className="detail-card" key={value.title}><span className="number-label">0{index + 1}</span><h3>{value.title}</h3><p>{value.body}</p></div>)}</div>
        </div>
      </section>

      <section id="process" className="section section-dark">
        <div className="container">
          <SectionHeading eyebrow="Our process" title="Shared direction. Visible progress." description="A clear path from the first conversation to a working product, with a useful outcome at each step." />
          <div className="grid-4 process-grid">{processSteps.map((step, index) => <div className="process-card" key={step.title}><span className="number-label">0{index + 1}</span><h3>{step.title}</h3><p>{step.body}</p><p className="process-outcome">{step.outcome}</p></div>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container split-layout">
          <SectionHeading eyebrow="A thoughtful working relationship" title="Close to the problem. Clear about the work." description="We work with you to understand your context, review the choices, and keep the project moving in an agreed direction." />
          <div className="detail-card"><h3>What you can expect</h3><ul className="plain-list"><li>A conversation about the business before the technology.</li><li>A scope with assumptions and responsibilities made clear.</li><li>Working software and designs you can review along the way.</li><li>A handover and next-step plan agreed before launch.</li></ul><Link href="/work" className="text-link">See our project work <Arrow /></Link></div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeading eyebrow="Our toolbox" title="Tools we trust.\nAcross every layer." description="Languages, frameworks, clouds and AI models used across our projects." />
          <TechGrid />
        </div>
      </section>
      <CtaBand title="Let's connect the right things." description="Tell us about your business and what you want to make possible. We will start there." />
    </div>
  );
}
