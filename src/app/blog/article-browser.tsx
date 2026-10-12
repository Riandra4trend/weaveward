"use client";

import { useMemo, useState, type ReactNode } from "react";
import styles from "./blog.module.css";
import { PAGE_SIZE } from "./page-size";

type Item = { slug: string; title: string; excerpt: string; category: string; categorySlug: string; tags: string[]; service: string; card: ReactNode };

export default function ArticleBrowser({ items, initialSearch = "", initialCategory = "", initialTag = "", initialService = "" }: { items: Item[]; initialSearch?: string; initialCategory?: string; initialTag?: string; initialService?: string }) {
  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const [tag, setTag] = useState(initialTag);
  const [service, setService] = useState(initialService);
  const [page, setPage] = useState(1);
  const categories = useMemo(() => [...new Map(items.map((item) => [item.categorySlug, item.category])).entries()].sort((a, b) => a[1].localeCompare(b[1])), [items]);
  const filtered = useMemo(() => {
    const terms = search.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return items.filter((item) => {
      const haystack = `${item.title} ${item.excerpt} ${item.category} ${item.tags.join(" ")}`.toLowerCase();
      return terms.every((term) => haystack.includes(term)) && (!category || item.categorySlug === category) && (!tag || item.tags.some((value) => value.toLowerCase() === tag.toLowerCase())) && (!service || item.service === service);
    });
  }, [items, search, category, tag, service]);
  const pages = Math.ceil(filtered.length / PAGE_SIZE);
  const currentPage = Math.min(page, Math.max(1, pages));
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const pageNumbers = pages <= 5 ? Array.from({ length: pages }, (_, index) => index + 1) : [...new Set([1, Math.max(1, currentPage - 1), currentPage, Math.min(pages, currentPage + 1), pages])].sort((a, b) => a - b);
  function changePage(next: number) { setPage(next); document.getElementById("article-library")?.scrollIntoView({ behavior: "smooth", block: "start" }); }
  function reset() { setSearch(""); setCategory(""); setTag(""); setService(""); setPage(1); }
  return <>
    <div className={styles.toolbar}>
      <label className={styles.search}><span className="sr-only">Search articles</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg><input type="search" placeholder="Search a topic, question, or technology…" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} />{search && <button className={styles.clearSearch} type="button" aria-label="Clear search" onClick={() => { setSearch(""); setPage(1); }}>×</button>}</label>
      <p className={styles.count} aria-live="polite">{filtered.length} {filtered.length === 1 ? "article" : "articles"}{search && " found"}</p>
    </div>
    <div className={styles.filters} aria-label="Filter articles by category"><button type="button" className={styles.filter} aria-pressed={!category} onClick={() => { setCategory(""); setPage(1); }}>All insights</button>{categories.map(([slug, name]) => <button key={slug} type="button" className={styles.filter} aria-pressed={category === slug} onClick={() => { setCategory(slug); setPage(1); }}>{name}</button>)}</div>
    {(tag || service) && <div className={styles.activeTag}><span>Filtered by</span>{tag && <button onClick={() => { setTag(""); setPage(1); }} aria-label={`Remove ${tag} tag filter`}>#{tag} ×</button>}{service && <button onClick={() => { setService(""); setPage(1); }} aria-label="Remove service filter">{service.replace(/-/g, " ")} ×</button>}</div>}
    {visible.length ? <div className="grid-3">{visible.map((item) => <div key={item.slug}>{item.card}</div>)}</div> : <div className={styles.empty}><h2>No matching articles yet.</h2><p>This library contains our currently available articles. Try a broader term such as “AI”, “mobile”, or “data”, or explore all topics.</p><button type="button" className="button button-secondary" onClick={reset}>Explore all articles</button></div>}
    {pages > 1 && <nav aria-label="Article pages" className={styles.pagination}><button type="button" aria-label="Previous page" disabled={currentPage === 1} onClick={() => changePage(currentPage - 1)}>←</button>{pageNumbers.map((number, index) => <span className={styles.pageNumber} key={number}>{index > 0 && number - pageNumbers[index - 1] > 1 && <span className={styles.pageGap} aria-hidden="true">…</span>}<button type="button" aria-label={`Page ${number}`} aria-current={currentPage === number ? "page" : undefined} onClick={() => changePage(number)}>{number}</button></span>)}<button type="button" aria-label="Next page" disabled={currentPage === pages} onClick={() => changePage(currentPage + 1)}>→</button></nav>}
  </>;
}
