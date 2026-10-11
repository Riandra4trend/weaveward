"use client";

import { useState, type ReactNode } from "react";
import type { CaseStudyStatus, ServiceSlug } from "@/content/types";
import styles from "./work.module.css";

type Item = { slug: string; services: ServiceSlug[]; status: CaseStudyStatus; card: ReactNode };
const filters: { value: string; label: string }[] = [
  { value: "all", label: "All projects" },
  { value: "ai-solutions", label: "AI solutions" },
  { value: "web-apps", label: "Web apps" },
  { value: "mobile-apps", label: "Mobile apps" },
  { value: "business-systems", label: "Business systems" },
  { value: "computer-vision", label: "Computer vision" },
];

export default function WorkBrowser({ items }: { items: Item[] }) {
  const [service, setService] = useState("all");
  const [status, setStatus] = useState("all");
  const available = new Set(items.flatMap((item) => item.services));
  const statuses = [...new Set(items.map((item) => item.status))];
  const filtered = items.filter((item) => (service === "all" || item.services.includes(service as ServiceSlug)) && (status === "all" || item.status === status));
  return <>
    <div className={styles.toolbar}>
      <div className={styles.filters} aria-label="Filter projects by service">
        {filters.filter((filter) => filter.value === "all" || available.has(filter.value as ServiceSlug)).map((filter) => <button key={filter.value} type="button" className={styles.filter} aria-pressed={service === filter.value} onClick={() => setService(filter.value)}>{filter.label}</button>)}
      </div>
      <label className={styles.selectLabel}>PROJECT STATUS<select value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">All statuses</option>{statuses.map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
    </div>
    <p className={styles.resultCount} aria-live="polite">Showing {filtered.length} of {items.length} projects</p>
    {filtered.length ? <div className="grid-2">{filtered.map((item) => <div key={item.slug}>{item.card}</div>)}</div> : <div className={styles.empty}><h2>No projects in this view yet.</h2><p>Try another service or browse the full portfolio.</p><button type="button" className="button button-secondary" onClick={() => { setService("all"); setStatus("all"); }}>View all projects</button></div>}
  </>;
}
