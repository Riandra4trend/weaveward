"use client";

import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { services as siteServices } from "@/content/services";
import styles from "./contact.module.css";

const services = [
  ...siteServices.map(({ slug, name }) => [slug, name] as const),
  ["other", "Not sure yet / Other"],
] as const;

type Turnstile = {
  render(element: HTMLElement, options: object): string;
  reset(id?: string): void;
};
declare global { interface Window { turnstile?: Turnstile; } }

export default function ContactForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [fields, setFields] = useState<Record<string, string>>({});
  const [token, setToken] = useState("");
  const widget = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);
  const errorSummary = useRef<HTMLDivElement>(null);
  const serviceSelect = useRef<HTMLSelectElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    const requestedService = new URLSearchParams(window.location.search).get("service");
    if (serviceSelect.current && services.some(([value]) => value === requestedService)) {
      serviceSelect.current.value = requestedService!;
    }
  }, []);

  function renderTurnstile() {
    if (widget.current && window.turnstile && !widgetId.current) {
      widgetId.current = window.turnstile.render(widget.current, {
        sitekey: siteKey,
        action: "contact",
        theme: "light",
        size: "flexible",
        callback: (value: string) => setToken(value),
        "expired-callback": () => setToken(""),
        "error-callback": () => { setToken(""); setError("The security check could not load. Please refresh or use another contact option."); },
      });
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    setFields({});
    const form = new FormData(event.currentTarget);
    const query = new URLSearchParams(window.location.search);
    const utm = Object.fromEntries(
      ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
        .map((key) => [key, query.get(key) ?? ""]),
    );
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(form), consent: form.get("consent") === "on",
          turnstileToken: token, source: window.location.pathname, utm,
        }),
      });
      const result = await response.json();
      if (!response.ok || result.saved !== true) {
        setFields(result.fields ?? {});
        throw new Error(result.error ?? "We could not save your enquiry. Please try again.");
      }
      try {
        sessionStorage.setItem("weaveward-enquiry-receipt", JSON.stringify({ reference: result.reference, savedAt: Date.now() }));
      } catch { /* Storage may be disabled; the receipt page offers a generic fallback. */ }
      router.push("/contact/thank-you");
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "We could not connect. Please try again.");
      setPending(false);
      setToken("");
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
      requestAnimationFrame(() => errorSummary.current?.focus());
    }
  }

  const fieldError = (name: string) => fields[name]
    ? <span id={`${name}-error`} className={styles.fieldError}>{fields[name]}</span> : null;
  const invalid = (name: string) => ({ "aria-invalid": Boolean(fields[name]), "aria-describedby": fields[name] ? `${name}-error` : undefined });

  return (
    <form onSubmit={submit} className={styles.form} aria-busy={pending}>
      <div className={styles.formIntro}><h2>Tell us what you have in mind.</h2><p>Start with the challenge. We will work out the right approach together.</p></div>
      {error && <div ref={errorSummary} role="alert" tabIndex={-1} className={styles.error}>{error}</div>}
      <div className={styles.formGrid}>
        <div className={styles.field}><label htmlFor="name">Your name <span>*</span></label><input id="name" name="name" autoComplete="name" placeholder="How should we call you?" required minLength={2} maxLength={100} {...invalid("name")} />{fieldError("name")}</div>
        <div className={styles.field}><label htmlFor="company">Company <span className={styles.optional}>optional</span></label><input id="company" name="company" autoComplete="organization" placeholder="Your team or business" maxLength={160} {...invalid("company")} />{fieldError("company")}</div>
        <div className={styles.field}><label htmlFor="email">Email address <span>*</span></label><input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={254} {...invalid("email")} />{fieldError("email")}</div>
        <div className={styles.field}><label htmlFor="whatsapp">WhatsApp number <span>*</span></label><input id="whatsapp" name="whatsapp" type="tel" autoComplete="tel" placeholder="+62 812 3456 7890" required minLength={9} maxLength={25} {...invalid("whatsapp")} />{fieldError("whatsapp")}</div>
        <div className={styles.field}><label htmlFor="service">What do you need? <span>*</span></label><select ref={serviceSelect} id="service" name="service" required defaultValue="" {...invalid("service")}><option value="" disabled>Choose a service</option>{services.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>{fieldError("service")}</div>
        <div className={styles.field}><label htmlFor="budget">Budget range <span className={styles.optional}>optional</span></label><select id="budget" name="budget" defaultValue="" {...invalid("budget")}><option value="">Select a range (IDR)</option><option value="under-25m">Under Rp25 million</option><option value="25m-75m">Rp25–75 million</option><option value="75m-150m">Rp75–150 million</option><option value="150m-plus">Rp150 million+</option><option value="not-sure">Let&apos;s discuss</option></select>{fieldError("budget")}</div>
      </div>
      <div className={styles.field}><label htmlFor="message">A little about your project <span>*</span></label><textarea id="message" name="message" rows={5} placeholder="What are you trying to improve or build? Tell us about your goals, current challenges, and any timeline you have in mind." required minLength={20} maxLength={5000} {...invalid("message")} />{fieldError("message")}<small>A few sentences is enough. Please keep passwords and sensitive business data out of this form.</small></div>
      <div className={styles.honeypot} aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <div className={styles.consent}><input id="consent" name="consent" type="checkbox" required {...invalid("consent")} /><label htmlFor="consent">I agree that Weaveward may contact me about this enquiry and handle my details as described in the <Link href="/privacy">privacy policy</Link>. <span>*</span></label></div>
      {fieldError("consent")}
      {siteKey && <><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" onReady={renderTurnstile} onError={() => setError("The security check could not load. Please refresh or use another contact option.")} /><div ref={widget} />{fieldError("turnstileToken")}</>}
      <button className="button button-primary" type="submit" disabled={pending || Boolean(siteKey && !token)}>{pending ? "Saving your enquiry…" : "Send project enquiry"}<span aria-hidden="true">↗</span></button>
      <p className={styles.formNote}>Required fields are marked with *. Your enquiry is saved for our team to review.</p>
      <noscript><p className={styles.error}>Please enable JavaScript to submit this form, or use one of the direct contact options.</p></noscript>
    </form>
  );
}
