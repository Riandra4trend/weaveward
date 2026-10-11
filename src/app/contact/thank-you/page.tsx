import type { Metadata } from "next";
import Link from "next/link";
import { site, whatsappLink } from "@/content/site";
import styles from "../contact.module.css";
import EnquiryReceipt from "./receipt";

export const metadata: Metadata = { title: "Enquiry saved", robots: { index: false, follow: true } };

export default function ThankYouPage() {
  const whatsapp = whatsappLink(site.contactDefaults.whatsapp);
  return <section className={`section ${styles.thankYou}`}><div className="container"><div className={styles.successIcon} aria-hidden="true">↗</div><EnquiryReceipt /><div className={styles.successActions}><Link href="/" className="button button-primary">Back to home <span aria-hidden="true">↗</span></Link><Link href="/contact" className="button button-secondary">Contact our team</Link>{whatsapp && <a href={whatsapp} className="button button-secondary" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>}</div><p className={styles.formNote}>Questions about your information? Read our <Link href="/privacy">privacy policy</Link>.</p></div></section>;
}
