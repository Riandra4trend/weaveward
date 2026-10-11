import Link from "next/link";
import { Arrow } from "@/components/site-ui";
export default function NotFound() { return <section className="section"><div className="container empty-state"><span className="eyebrow">404 / A loose thread</span><h1>This page isn’t here.</h1><p>Let’s get you back to the work, ideas, and people you came for.</p><div className="button-row"><Link href="/" className="button button-primary">Back to home <Arrow /></Link><Link href="/contact" className="button button-secondary">Contact us</Link></div></div></section>; }
