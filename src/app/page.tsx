import Link from "next/link";
import type { Metadata } from "next";
import { connection } from "next/server";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { processSteps } from "@/content/process";
import { getArticles, getCaseStudies } from "@/lib/content";
import { Arrow, ArticleCard, CtaBand, Eyebrow, Icon, SectionHeading, StructuredData, WorkCard } from "@/components/site-ui";
import { TechMarquee } from "@/components/tech-marquee";
import { WeaveVisual } from "@/components/weave-visual";
import { defaultTitle } from "@/content/metadata";
import { site } from "@/content/site";
import { graph, organizationId, webPage } from "@/lib/structured-data";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  await connection();
  const [work, articles] = await Promise.all([getCaseStudies(), getArticles()]);
  const selectedWork = ["finly-personal-finance-split-bill-app", "motor-insurance-claim-triage", "spatial-digital-twin"]
    .map((slug) => work.find((item) => item.slug === slug)).filter((item) => item !== undefined);
  return <>
    <StructuredData data={graph(webPage("/", { name: defaultTitle, description: site.description, about: { "@id": organizationId }, breadcrumb: false }))} />
    <section className="home-hero"><div className="container hero-grid"><div className="hero-copy"><Eyebrow>Software, woven around your business</Eyebrow><h1>Good ideas.<br />Connected systems.<br /><span>Real possibilities.</span></h1><p>We build web apps, mobile products, and AI that connect the moving parts of your business. Thoughtfully designed. Built to work together.</p><div className="button-row"><Link className="button button-primary" href="/contact">Let’s build something <Arrow /></Link><Link className="button button-secondary" href="/work">Explore our work <Arrow /></Link></div><div className="hero-caption"><span className="status-dot" />Built for businesses in Indonesia. Ready for what’s next.</div></div><WeaveVisual /></div></section>
    <div className="capability-strip"><div className="container"><span>FROM THE FIRST IDEA TO THE EVERYDAY WORK</span><div><span>Digital products</span><i /><span>Business systems</span><i /><span>Applied AI</span><i /><span>Data & insight</span></div></div></div>
    <TechMarquee />
    <section className="section" id="services"><div className="container"><div className="section-top"><SectionHeading eyebrow="What we do" title="The right technology.\nFor the way you work." description="Start with a business need. Bring together the tools, people, and information to solve it." /><Link href="/services" className="text-link">Explore all services <Arrow /></Link></div><div className="services-grid">{services.map((service, index) => <Link href={`/services/${service.slug}`} className="service-card" key={service.slug}><div className="card-top"><Icon name={service.icon} /><span className="card-number">0{index + 1}</span></div><h3>{service.name}</h3><p>{service.summary}</p><span className="card-link">Explore service <Arrow /></span></Link>)}<div className="service-prompt"><span className="eyebrow">Start with the problem</span><h3>Not sure what you need yet?</h3><p>Tell us what is slowing you down. We can work out the next step together.</p><Link href="/contact" className="text-link">Talk to our team <Arrow /></Link></div></div></div></section>
    <section className="section section-soft" id="work"><div className="container"><div className="section-top"><SectionHeading eyebrow="Selected work" title="A closer look at\nwhat we’re building." description="Explore our internal products and prototypes, with the details behind the design and engineering." /><Link href="/work" className="text-link">View all projects <Arrow /></Link></div><div className="grid-3 work-grid">{selectedWork.map((study) => <WorkCard study={study} key={study.slug} />)}</div></div></section>
    <section className="section section-dark"><div className="container"><div className="section-top"><SectionHeading eyebrow="How we work" title="Clarity at every step." description="A shared understanding of the problem. A clear plan. Working software you can see, try, and improve." /><span className="process-aside">FROM DISCOVERY<br />TO DELIVERY</span></div><div className="process-grid">{processSteps.map((step, index) => <div className="process-step" key={step.title}><span className="step-number">0{index + 1}</span><h3>{step.title}</h3><p>{step.body}</p><span className="step-outcome">{step.outcome}</span></div>)}</div></div></section>
    <section className="section"><div className="container industries-home"><SectionHeading eyebrow="Built around your world" title="Different industries.\nConnected challenges." description="From a shop floor to a delivery route, good software starts with understanding how the business runs." /><div className="industry-list">{industries.map((industry) => <Link href={`/industries/${industry.slug}`} key={industry.slug}><Icon name={industry.icon} /><span>{industry.name}</span><Arrow /></Link>)}</div></div></section>
    <section className="section section-soft"><div className="container"><div className="section-top"><SectionHeading eyebrow="Articles & insights" title="Make your next move\na more informed one." description="Practical perspectives on software, AI, and the decisions behind a digital business." /><Link className="text-link" href="/blog">Read our articles <Arrow /></Link></div><div className="grid-3">{articles.slice(0, 3).map((article) => <ArticleCard article={article} key={article.slug} />)}</div></div></section>
    <CtaBand />
  </>;
}
