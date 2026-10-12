"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { services } from "@/content/services";
import { site } from "@/content/site";
import type { CmsArticle } from "@/lib/cms";
import styles from "./admin.module.css";

type Editable = Pick<CmsArticle, "title" | "slug" | "bodyMarkdown" | "excerpt" | "category" | "tags" | "service" | "thumbnail" | "thumbnailAlt" | "metaTitle" | "metaDescription" | "status">;
const empty: Editable = { title: "", slug: "", bodyMarkdown: "", excerpt: "", category: "Digital Transformation", tags: [], service: "it-consulting", thumbnail: "", thumbnailAlt: "", metaTitle: "", metaDescription: "", status: "draft" };
const PAGE_SIZE = 12;
const slugify = (text: string) => text.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 100);
const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
const editable = (article: CmsArticle): Editable => Object.fromEntries(Object.keys(empty).map(key => [key, article[key as keyof Editable]])) as Editable;
const formatDate = (date: string) => date ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(date)) : "Not published";

async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, { cache: "no-store", ...init });
  const result = await response.json();
  if (!response.ok) {
    if (response.status === 401) window.dispatchEvent(new Event("cms-session-expired"));
    const labels: Record<string, string> = { title: "Title", slug: "URL slug", bodyMarkdown: "Article body", excerpt: "Excerpt", category: "Category", tags: "Tags", service: "Related service", thumbnail: "Thumbnail", thumbnailAlt: "Alternative text", metaTitle: "SEO title", metaDescription: "Meta description", version: "Article version" };
    const fields = result.fields && typeof result.fields === "object" && !Array.isArray(result.fields)
      ? Object.entries(result.fields).flatMap(([key, message]) => typeof message === "string" ? [`${labels[key] || key}: ${message}`] : []).join(" ") : "";
    throw new Error([result.error || "This action could not be completed. Please try again.", fields].filter(Boolean).join(" "));
  }
  return result;
}

export default function AdminWorkspace() {
  const router = useRouter();
  const query = useSearchParams();
  const selected = query.get("article");
  const [articles, setArticles] = useState<CmsArticle[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [article, setArticle] = useState<CmsArticle | null>(null);
  const [form, setForm] = useState<Editable>(empty);
  const [dirty, setDirty] = useState(false);
  const [pending, setPending] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [tab, setTab] = useState("write");
  const [preview, setPreview] = useState("");
  const [previewing, setPreviewing] = useState(false);
  const [slugEdited, setSlugEdited] = useState(false);
  const [tagText, setTagText] = useState("");
  const [loadingArticle, setLoadingArticle] = useState(Boolean(selected && selected !== "new"));
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const activeSelection = useRef(selected);
  const acceptedSelection = useRef(selected);
  const loadedSelection = useRef<string | null | undefined>(undefined);
  const dirtyState = useRef(false);
  const busyState = useRef(false);

  useEffect(() => { activeSelection.current = selected; }, [selected]);
  useEffect(() => { dirtyState.current = dirty; }, [dirty]);
  useEffect(() => { busyState.current = pending || uploading; }, [pending, uploading]);

  useEffect(() => {
    const expired = () => router.replace("/admin/login");
    window.addEventListener("cms-session-expired", expired);
    return () => window.removeEventListener("cms-session-expired", expired);
  }, [router]);

  useEffect(() => {
    let active = true;
    api<{ configured: boolean; authenticated: boolean }>("/api/admin/session").then(session => {
      if (!session.authenticated) { router.replace("/admin/login"); return; }
      return api<{ articles: CmsArticle[] }>("/api/admin/articles").then(result => { if (active) { setArticles(result.articles); setReady(true); } });
    }).catch(cause => { if (active) setError(cause.message); });
    return () => { active = false; };
  }, [router]);

  useEffect(() => {
    let active = true;
    // Back/Forward changes the query without using navigate(). Bind the editor
    // to that selection before exposing any fields or accepting a save.
    Promise.resolve().then(async () => {
      if (!active) return;
      const previous = acceptedSelection.current;
      if (selected !== previous && (dirtyState.current || busyState.current)) {
        const message = busyState.current ? "An article action is still running. Leave this editor?" : "Leave this article? Your unsaved changes will be lost.";
        if (!window.confirm(message)) {
          router.replace(previous ? `/admin?article=${encodeURIComponent(previous)}` : "/admin");
          return;
        }
      }
      acceptedSelection.current = selected;
      // Returning after a canceled history change must preserve the dirty form.
      if (loadedSelection.current === selected) return;
      loadedSelection.current = undefined;
      setError(""); setNotice(""); setPreview(""); setDirty(false); dirtyState.current = false;
      if (!selected || selected === "new") {
        setArticle(null); setForm({ ...empty, tags: [] }); setTagText(""); setSlugEdited(false); setTab("write"); setLoadingArticle(false);
        loadedSelection.current = selected;
        if (selected === "new") window.requestAnimationFrame(() => { if (active) titleRef.current?.focus(); });
        return;
      }
      setLoadingArticle(true); setArticle(null);
      try {
        const result = await api<{ article: CmsArticle }>(`/api/admin/articles/${encodeURIComponent(selected)}`);
        if (active && activeSelection.current === selected) {
          loadedSelection.current = selected;
          setArticle(result.article); setForm(editable(result.article)); setTagText(result.article.tags.join(", ")); setSlugEdited(true); setTab("write");
        }
      } catch (cause) { if (active) setError(cause instanceof Error ? cause.message : "The article could not be loaded."); }
      finally { if (active) setLoadingArticle(false); }
    });
    return () => { active = false; };
  }, [selected, router]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  useEffect(() => {
    if (tab !== "preview" || !selected) return;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      setPreviewing(true);
      api<{ html: string }>("/api/admin/preview", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ bodyMarkdown: form.bodyMarkdown }), signal: controller.signal }).then(result => setPreview(result.html)).catch(cause => { if (cause.name !== "AbortError") setError(cause.message); }).finally(() => { if (!controller.signal.aborted) setPreviewing(false); });
    }, 250);
    return () => { window.clearTimeout(timeout); controller.abort(); };
  }, [tab, selected, form.bodyMarkdown]);

  function update<K extends keyof Editable>(key: K, value: Editable[K]) { setForm(previous => ({ ...previous, [key]: value })); setDirty(true); setNotice(""); }
  function navigate(id?: string) {
    if (pending || uploading) return;
    if (dirty && !window.confirm("Leave this article? Your unsaved changes will be lost.")) return;
    setDirty(false); dirtyState.current = false; setError(""); setNotice(""); setLoadingArticle(Boolean(id && id !== "new"));
    if (id === "new") { setArticle(null); setForm({ ...empty, tags: [] }); setTagText(""); setSlugEdited(false); setTab("write"); window.setTimeout(() => titleRef.current?.focus(), 50); }
    router.push(id ? `/admin?article=${encodeURIComponent(id)}` : "/admin");
  }
  function titleChanged(title: string) { setForm(previous => ({ ...previous, title, ...(!slugEdited && !article?.publishedAt ? { slug: slugify(title) } : {}) })); setDirty(true); setNotice(""); }
  function insertMarkdown(before: string, after = "") {
    const textarea = bodyRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart, end = textarea.selectionEnd;
    const selection = form.bodyMarkdown.slice(start, end) || "Your text";
    update("bodyMarkdown", form.bodyMarkdown.slice(0, start) + before + selection + after + form.bodyMarkdown.slice(end));
    window.setTimeout(() => { textarea.focus(); textarea.setSelectionRange(start + before.length, start + before.length + selection.length); }, 0);
  }
  async function refreshArticles() { const result = await api<{ articles: CmsArticle[] }>("/api/admin/articles"); setArticles(result.articles); }
  async function save(status: "draft" | "published") {
    if (pending || uploading) return;
    if (!selected || loadingArticle || (selected === "new" ? article !== null : article?.id !== selected)) { setError("Wait for the selected article to finish loading before saving."); return; }
    if (!form.title.trim() || !form.slug.trim() || !form.excerpt.trim() || !form.bodyMarkdown.trim()) { setError("Add a title, URL slug, excerpt and article body before saving."); return; }
    if (status === "published" && form.thumbnail && !form.thumbnailAlt.trim()) { setError("Add meaningful alternative text for the thumbnail before publishing."); return; }
    setPending(true); setError(""); setNotice("");
    const savingSelection = selected;
    try {
      const result = await api<{ article: CmsArticle }>(article ? `/api/admin/articles/${encodeURIComponent(article.id)}` : "/api/admin/articles", { method: article ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, status, ...(article ? { version: article.version } : {}) }) });
      if (activeSelection.current !== savingSelection) return;
      setArticle(result.article); setForm(editable(result.article)); setTagText(result.article.tags.join(", ")); setDirty(false); dirtyState.current = false;
      const savedSelection = article ? savingSelection : result.article.id;
      if (!article) {
        acceptedSelection.current = result.article.id; loadedSelection.current = result.article.id;
        router.replace(`/admin?article=${encodeURIComponent(result.article.id)}`);
      }
      await refreshArticles();
      if (activeSelection.current === savedSelection || (!article && activeSelection.current === savingSelection)) setNotice(status === "published" ? "Published. The article is live on the website." : "Draft saved. It is visible only in this workspace.");
    } catch (cause) { if (activeSelection.current === savingSelection) setError(cause instanceof Error ? cause.message : "The article could not be saved."); }
    finally { setPending(false); }
  }
  async function unpublish() {
    if (!window.confirm("Move this article to draft? It will be removed from the public blog, sitemap and feed.")) return;
    await save("draft");
  }
  async function removeArticle() {
    if (pending || uploading || !article || article.id !== selected || !window.confirm(`Delete "${article.title}"? It will be removed from the blog and this workspace.`)) return;
    setPending(true); setError("");
    const deletingSelection = selected;
    try { await api(`/api/admin/articles/${encodeURIComponent(article.id)}`, { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ version: article.version }) }); await refreshArticles(); if (activeSelection.current !== deletingSelection) return; setDirty(false); dirtyState.current = false; router.replace("/admin"); setNotice("Article deleted."); }
    catch (cause) { if (activeSelection.current === deletingSelection) setError(cause instanceof Error ? cause.message : "The article could not be deleted."); }
    finally { setPending(false); }
  }
  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]; if (!file) return;
    if (file.size > 5_000_000 || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) { setError("Choose a JPEG, PNG or WebP image smaller than 5 MB."); event.target.value = ""; return; }
    setUploading(true); setError("");
    const uploadingSelection = selected;
    try { const data = new FormData(); data.set("file", file); const result = await api<{ url: string }>("/api/admin/media", { method: "POST", body: data }); if (activeSelection.current === uploadingSelection) update("thumbnail", result.url); }
    catch (cause) { if (activeSelection.current === uploadingSelection) setError(cause instanceof Error ? cause.message : "Upload failed."); }
    finally { setUploading(false); event.target.value = ""; }
  }
  async function logout() {
    if (pending || uploading) return;
    if (dirty && !window.confirm("Sign out and discard your unsaved changes?")) return;
    try { await api("/api/admin/logout", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }); router.replace("/admin/login"); router.refresh(); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Sign-out failed."); }
  }
  const categories = [...new Set(articles.map(item => item.category))].sort();
  const filtered = articles.filter(item => (filter === "all" || item.status === filter) && `${item.title} ${item.category} ${item.tags.join(" ")}`.toLowerCase().includes(search.toLowerCase().trim()));
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const words = wordCount(form.bodyMarkdown);
  const seoTitle = form.metaTitle || form.title || "Your article title";
  const description = form.metaDescription || form.excerpt;
  const selectionMatches = selected === "new" ? article === null : Boolean(article && article.id === selected);
  const editorLoading = loadingArticle || !selectionMatches;
  const checks = [["A clear article title", form.title.trim().length >= 10], ["Description between 120 and 160 characters", description.length >= 120 && description.length <= 160], ["A useful, substantive article", words >= 300], ["Descriptive thumbnail alternative text", !form.thumbnail || form.thumbnailAlt.trim().length >= 8], ["A relevant internal link", /\]\(\/(?:blog|services|work)\//.test(form.bodyMarkdown)]] as const;

  return <div className={styles.workspace}>
    <aside className={styles.sideNav}><Link href="/" className={styles.wordmark} aria-disabled={pending || uploading} onClick={event => { if (pending || uploading) event.preventDefault(); }}><span aria-hidden="true">w</span>weaveward.</Link><p className={styles.sideLabel}>EDITORIAL WORKSPACE</p><button disabled={pending || uploading} className={styles.navActive} onClick={() => navigate()}><span aria-hidden="true">▤</span> Articles</button><Link href="/blog" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">↗</span> Open website</Link><div className={styles.sideBottom}><p>Write with purpose.<br />Publish with confidence.</p><button disabled={pending || uploading} onClick={logout}>Sign out <span aria-hidden="true">→</span></button></div></aside>
    <div className={styles.workspaceMain}><header className={styles.workspaceBar}><span>Weaveward / <strong>{selected ? "Article editor" : "Articles"}</strong></span><div><Link href="/blog" target="_blank" rel="noopener noreferrer">View blog ↗</Link><span className={styles.avatar} aria-label="Weaveward admin">W</span></div></header>
      <div className={styles.mobileNav}><button disabled={pending || uploading} onClick={() => navigate()}>Articles</button><button disabled={pending || uploading} onClick={logout}>Sign out</button></div>
      {!ready ? <div className={styles.loading} role="status">{error ? <p className={styles.error}>{error}</p> : "Opening your workspace..."}</div> : <div className={styles.content}>
        {!selected ? <><div className={styles.pageHeading}><div><p className={styles.eyebrow}>YOUR INSIGHTS LIBRARY</p><h1>Good ideas, published.</h1><p>Create and manage the articles that help your audience make better decisions.</p></div><button className={styles.primaryButton} onClick={() => navigate("new")}><span aria-hidden="true">+</span> New article</button></div>
          <div className={styles.stats}><div><span>Total articles</span><strong>{articles.length}</strong><p>Your editorial library</p></div><div><span>Published</span><strong>{articles.filter(a => a.status === "published").length}</strong><p>Visible on the website</p></div><div><span>Drafts</span><strong>{articles.filter(a => a.status === "draft").length}</strong><p>Ready for the next edit</p></div></div>
          {notice && <p className={styles.success} role="status">{notice}</p>}{error && <p className={styles.error} role="alert">{error}</p>}
          <section className={styles.libraryPanel}><div className={styles.libraryToolbar}><div className={styles.statusFilters} aria-label="Filter articles by status">{["all", "published", "draft"].map(status => <button key={status} aria-pressed={filter === status} onClick={() => { setFilter(status); setPage(1); }}>{status === "all" ? "All articles" : status === "draft" ? "Drafts" : "Published"}</button>)}</div><label className={styles.search}><span className="sr-only">Search articles</span><input type="search" value={search} placeholder="Search articles..." onChange={event => { setSearch(event.target.value); setPage(1); }} /></label></div>
            <div className={styles.articleList}><div className={styles.listHeader}><span>ARTICLE</span><span>STATUS</span><span>UPDATED</span><span /></div>{visible.length ? visible.map(item => <button className={styles.articleRow} key={item.id} onClick={() => navigate(item.id)}><div className={styles.rowTitle}><span className={styles.documentIcon} aria-hidden="true">▤</span><div><strong>{item.title}</strong><span>{item.category}</span></div></div><span className={`${styles.badge} ${item.status === "published" ? styles.published : styles.draft}`}>{item.status}</span><time className={styles.rowDate} dateTime={item.updatedAt}>{formatDate(item.updatedAt || item.date)}</time><span className={styles.editLink}>Edit →</span></button>) : <div className={styles.empty}><h2>No articles here yet.</h2><p>{search ? "Try a broader search term." : "Start a draft and give your next idea a home."}</p><button className={styles.secondaryButton} onClick={() => navigate("new")}>Create an article</button></div>}</div>
            <div className={styles.listFooter}><span>{filtered.length ? `${(currentPage - 1) * PAGE_SIZE + 1}–${Math.min(currentPage * PAGE_SIZE, filtered.length)}` : "0"} of {filtered.length} articles</span><div><button disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} aria-label="Previous article page">←</button><span>Page {currentPage} of {pages}</span><button disabled={currentPage === pages} onClick={() => setPage(currentPage + 1)} aria-label="Next article page">→</button></div></div>
          </section></> : editorLoading ? <div className={styles.loading} role="status">{error ? <><p className={styles.error} role="alert">{error}</p><button className={styles.secondaryButton} disabled={pending || uploading} onClick={() => navigate()}>All articles</button></> : "Loading article..."}</div> : <>
          <div className={styles.editorHeading}><div><button disabled={pending || uploading || !selectionMatches || loadingArticle} className={styles.backButton} onClick={() => navigate()}>← All articles</button><h1>{article ? "Edit article" : "Create an article"}</h1><p>{dirty ? "Unsaved changes" : article ? `Last saved ${formatDate(article.updatedAt)}` : "Start with a useful question. Give readers a clear answer."}</p></div><div className={styles.editorActions}>{article?.status === "published" && <Link className={styles.secondaryButton} href={`/blog/${article.slug}`} target="_blank" rel="noopener noreferrer">View article ↗</Link>}<button className={article?.status === "published" ? styles.primaryButton : styles.secondaryButton} disabled={pending || uploading || !selectionMatches || loadingArticle} onClick={() => save(article?.status || "draft")}>{pending ? "Saving..." : article?.status === "published" ? "Save changes" : "Save draft"}</button>{article?.status !== "published" && <button className={styles.primaryButton} disabled={pending || uploading || !selectionMatches || loadingArticle} onClick={() => save("published")}>Publish article <span aria-hidden="true">→</span></button>}</div></div>
          {error && <p className={styles.error} role="alert">{error}</p>}{notice && <p className={styles.success} role="status">{notice}</p>}
          <fieldset className={styles.editorGrid} disabled={pending || uploading || !selectionMatches || loadingArticle}><div className={styles.editorMain}><section className={styles.panel}><label htmlFor="article-title">Article title</label><input ref={titleRef} id="article-title" className={styles.titleInput} value={form.title} maxLength={160} placeholder="The question your article answers" onChange={event => titleChanged(event.target.value)} /><label htmlFor="article-slug">URL slug</label><div className={styles.slugField}><span>/blog/</span><input id="article-slug" value={form.slug} maxLength={100} disabled={Boolean(article?.publishedAt || article?.sourceSlug)} onChange={event => { setSlugEdited(true); update("slug", slugify(event.target.value)); }} /></div><p className={styles.fieldHelp}>{article?.publishedAt || article?.sourceSlug ? "The published URL stays stable when you edit this article." : "Short, descriptive and easy to share. Generated from the title until you edit it."}</p><label htmlFor="article-excerpt">Excerpt</label><textarea id="article-excerpt" value={form.excerpt} rows={3} maxLength={500} placeholder="Give readers a clear reason to open this article." onChange={event => update("excerpt", event.target.value)} /><p className={styles.fieldHelp}>{form.excerpt.length} characters · Used in the article cards and introduction.</p></section>
            <section className={styles.panel}><div className={styles.bodyHeader}><label htmlFor="article-body">Article body</label><div className={styles.editorTabs} role="tablist" aria-label="Editor view"><button role="tab" aria-selected={tab === "write"} aria-controls="article-write-panel" id="write-tab" onClick={() => setTab("write")}>Write</button><button role="tab" aria-selected={tab === "preview"} aria-controls="article-preview-panel" id="preview-tab" onClick={() => setTab("preview")}>Preview</button></div></div>
              {tab === "write" ? <div role="tabpanel" id="article-write-panel" aria-labelledby="write-tab"><div className={styles.markdownToolbar} aria-label="Markdown formatting"><button onClick={() => insertMarkdown("\n## ")} title="Insert heading">H2</button><button onClick={() => insertMarkdown("**", "**")} title="Bold text">B</button><button onClick={() => insertMarkdown("\n- ")} title="Insert list">List</button><button onClick={() => insertMarkdown("[", "](/services/web-apps)")} title="Insert link">Link</button><span>Markdown</span></div><textarea ref={bodyRef} id="article-body" className={styles.bodyInput} value={form.bodyMarkdown} spellCheck rows={24} placeholder={"Start with the answer.\n\n## A helpful heading\n\nAdd examples, evidence and practical next steps."} onChange={event => update("bodyMarkdown", event.target.value)} /></div> : <div role="tabpanel" id="article-preview-panel" aria-labelledby="preview-tab" className={styles.previewPanel}>{previewing && <p className={styles.fieldHelp} role="status">Rendering preview...</p>}{preview ? <article className="prose" dangerouslySetInnerHTML={{ __html: preview }} /> : <p className={styles.help}>Your rendered article will appear here.</p>}</div>}
              <div className={styles.bodyFooter}><span>{words} words</span><span>About {Math.max(1, Math.ceil(words / 220))} min read</span></div>
            </section></div>
            <aside className={styles.editorSidebar} aria-label="Article settings"><section className={styles.panel}><div className={styles.panelHeading}><h2>Publishing</h2><span className={`${styles.badge} ${article?.status === "published" ? styles.published : styles.draft}`}>{article?.status || "draft"}</span></div><p className={styles.help}>{article?.status === "published" ? `Published ${formatDate(article.publishedAt || article.date)}. Changes become visible when you save.` : "Drafts stay private. Publishing adds the article to the blog, sitemap and RSS feed."}</p><label htmlFor="article-category">Category</label><input id="article-category" list="article-categories" value={form.category} maxLength={80} onChange={event => update("category", event.target.value)} /><datalist id="article-categories">{categories.map(category => <option key={category} value={category} />)}</datalist><label htmlFor="article-service">Related service</label><select id="article-service" value={form.service} onChange={event => update("service", event.target.value)}>{services.map(service => <option key={service.slug} value={service.slug}>{service.name}</option>)}</select><label htmlFor="article-tags">Tags</label><input id="article-tags" value={tagText} placeholder="web apps, workflow, SME" onChange={event => { setTagText(event.target.value); update("tags", event.target.value.split(",").map(value => value.trim()).filter(Boolean).slice(0, 10)); }} /><p className={styles.fieldHelp}>Separate tags with commas.</p></section>
              <section className={styles.panel}><h2>Thumbnail</h2>{form.thumbnail ? <div className={styles.thumbnailPreview}><Image src={form.thumbnail} alt={form.thumbnailAlt || "Article thumbnail preview"} fill sizes="360px" unoptimized /></div> : <div className={styles.thumbnailEmpty}><span aria-hidden="true">▧</span><p>Add an image that helps explain your topic.</p></div>}<input ref={fileRef} type="file" hidden accept="image/png,image/jpeg,image/webp" onChange={upload} tabIndex={-1} /><button type="button" className={styles.secondaryButton} disabled={uploading} onClick={() => fileRef.current?.click()}>{uploading ? "Uploading..." : form.thumbnail ? "Replace image" : "Upload image"}</button><p className={styles.fieldHelp}>PNG, JPEG or WebP · Up to 5 MB locally; hosted limits may be smaller.</p><label htmlFor="article-thumbnail-alt">Alternative text</label><textarea id="article-thumbnail-alt" value={form.thumbnailAlt} rows={2} maxLength={200} placeholder="Describe what the image shows." onChange={event => update("thumbnailAlt", event.target.value)} />{form.thumbnail && <button className={styles.textButton} onClick={() => { update("thumbnail", ""); update("thumbnailAlt", ""); }}>Remove image</button>}</section>
              <section className={styles.panel}><h2>Search appearance</h2><div className={styles.searchPreview}><span>{site.url.replace(/^https?:\/\//, "")} › blog › {form.slug || "your-article"}</span><strong>{seoTitle}</strong><p>{description || "Your search description will appear here. Explain what the reader will learn."}</p></div><label htmlFor="article-meta-title">SEO title <span className={styles.optional}>optional</span></label><input id="article-meta-title" value={form.metaTitle} maxLength={160} placeholder={form.title || "Uses the article title"} onChange={event => update("metaTitle", event.target.value)} /><p className={styles.fieldHelp}>{seoTitle.length} characters · Aim for a clear, concise title.</p><label htmlFor="article-meta-description">Meta description <span className={styles.optional}>optional</span></label><textarea id="article-meta-description" value={form.metaDescription} rows={3} maxLength={300} placeholder="Uses the excerpt when left empty" onChange={event => update("metaDescription", event.target.value)} /><p className={styles.fieldHelp}>{description.length} characters</p><ul className={styles.editorChecks}>{checks.map(([label, done]) => <li key={label}><span className={done ? styles.checkDone : styles.checkPending} aria-hidden="true">{done ? "✓" : "○"}</span>{label}</li>)}</ul></section>
              {article && <section className={styles.panel}><h2>Article actions</h2>{article.status === "published" && <button className={styles.secondaryButton} disabled={pending} onClick={unpublish}>Move to draft</button>}<button className={styles.dangerButton} disabled={pending} onClick={removeArticle}>Delete article</button></section>}
            </aside></fieldset>
        </>}
      </div>}
    </div>
  </div>;
}
