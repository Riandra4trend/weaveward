import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, Icon, StructuredData } from "@/components/site-ui";
import { graph, webPage, organizationId } from "@/lib/structured-data";
import { formattedAddress, site, whatsappLink } from "@/content/site";
import ContactForm from "./contact-form";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Discuss your next web app, mobile app, business system or AI project with Weaveward. Tell us your challenge and start a practical conversation.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const person = site.contactDefaults;
  const whatsapp = whatsappLink(person.whatsapp);
  const address = formattedAddress();
  return (
    <>
      <section className="page-hero"><div className="container"><StructuredData data={graph(webPage("/contact", { type: "ContactPage", name: String(metadata.title), description: String(metadata.description), about: { "@id": organizationId } }))} /><Breadcrumbs path="/contact" items={[{ label: "Home", href: "/" }, { label: "Contact" }]} /><p className="eyebrow">LET&apos;S BUILD SOMETHING USEFUL</p><h1>Your next chapter<br />starts with a conversation.</h1><p className="hero-description">A clear idea, a messy workflow, or a big question. Wherever you are starting, we are ready to listen.</p></div></section>
      <section className={`section ${styles.contactSection}`}><div className={`container ${styles.layout}`}>
        <aside className={styles.aside}>
          <div className={styles.personCard}>
            <span className={styles.availability}><span /> PROJECT CONSULTATION</span>
            <div className={styles.avatar} aria-hidden="true">W<span>w</span></div>
            <h2>{person.name}</h2><p className={styles.role}>{person.role}</p>
            <p className={styles.personIntro}>Good software starts with understanding your business. Tell us what is slowing you down, and we can explore what comes next.</p>
            {whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={styles.directLink}><Icon name="chat" />Chat on WhatsApp<span aria-hidden="true">↗</span></a>}
            {person.email && <a href={`mailto:${person.email}`} className={styles.directLink}><Icon name="mail" /><span className={styles.email}>{person.email}</span><span aria-hidden="true">↗</span></a>}
            <div className={styles.officeHours}><Icon name="clock" /><div><span>Office hours</span><p>{person.officeHours}</p></div></div>
          </div>
          <div className={styles.nextSteps}><p className="eyebrow">WHAT HAPPENS NEXT</p><ol><li><span>01</span><div><h3>We understand the challenge.</h3><p>Your enquiry gives us a useful starting point for the conversation.</p></div></li><li><span>02</span><div><h3>We find the right approach.</h3><p>We discuss priorities, constraints, and a sensible first step.</p></div></li><li><span>03</span><div><h3>You get a clear way forward.</h3><p>We align on the scope before moving into a proposal.</p></div></li></ol></div>
          {address && <div className={styles.address}><h3>Visit our office</h3><p>{address}</p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a></div>}
          <p className={styles.explore}>Still exploring? <Link href="/services">See what we build <span aria-hidden="true">→</span></Link></p>
        </aside>
        <ContactForm />
      </div></section>
    </>
  );
}
