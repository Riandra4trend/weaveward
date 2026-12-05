---
title: "A clearer path from capability to conversation."
slug: weaveward-company-website
project: "Weaveward Website"
summary: "The Weaveward company website on Cloudflare Workers: service, industry and project pages, an owner CMS that publishes without a rebuild, and consent-based enquiry capture."
client: ""
industry: "Technology and professional services"
services: [web-apps, business-systems]
year: 2026
status: "Prototype"
stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cloudflare Workers", "OpenNext", "Cloudflare D1", "Zod", "unified", "Vitest", "Playwright", "GitHub Actions"]
stackLayers:
  frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Tailwind CSS Typography", "CSS Modules", "Simple Icons"]
  backend: ["Next.js Route Handlers", "Node.js", "Zod", "unified", "remark", "rehype", "gray-matter", "ts-pattern", "ts-belt", "Web Crypto API", "Resend (optional)", "Cloudflare Turnstile (optional)"]
  data: ["Cloudflare D1", "SQLite", "Markdown with front matter", "Prerendered JSON content", "Local files on Node (development)"]
  ai: []
  infrastructure: ["Cloudflare Workers", "OpenNext", "Wrangler", "Workers Static Assets", "Workers Logs", "IndexNow", "GitHub Actions", "Dependabot", "Biome", "Vitest", "Playwright", "axe-core", "Lefthook"]
designPalette:
  - name: "Electric blue"
    hex: "#0066fb"
    role: "Primary buttons, the call-to-action band, active navigation and focus rings"
  - name: "Link blue"
    hex: "#0059e0"
    role: "Text links and eyebrow labels on white and soft backgrounds"
  - name: "Weave cyan"
    hex: "#0ecdeb"
    role: "The lowercase w of the logo and the weave motif, never text"
  - name: "Text ink"
    hex: "#0e1726"
    role: "Headings and primary text on the white page"
  - name: "Night ink"
    hex: "#0b1220"
    role: "Dark process sections and code blocks"
  - name: "Mist"
    hex: "#f5f7fb"
    role: "Soft section backgrounds and page heroes"
results: []
featured: false
order: 230
evidence: ["README.md", "package.json", "wrangler.jsonc", "open-next.config.ts", "next.config.ts", "migrations/0001_capture_leads.sql", "migrations/0002_cms.sql", "scripts/generate-content.mts", "scripts/render-content.mts", "src/lib/content/prerendered.ts", "src/lib/content/articles.ts", "src/lib/markdown/render.ts", "src/lib/cms/store/d1.ts", "src/lib/cms/store/d1-sql.ts", "src/lib/cms/save-article.ts", "src/lib/cms/auth/login.ts", "src/lib/cms/auth/session.ts", "src/lib/cms/media/read.ts", "src/app/api/leads/route.ts", "src/lib/leads/submit-lead.ts", "src/lib/leads/storage.ts", "src/lib/leads/configuration.ts", "src/lib/leads/email.ts", "src/lib/seo/routing.ts", "src/lib/seo/markdown/static-twins.ts", "src/lib/seo/llms.ts", "src/lib/seo/robots.ts", "src/lib/seo/schema/site-graph.ts", "src/lib/logger/redact.ts", "src/lib/http/error-response.ts", "src/app/health/route.ts", "src/app/globals.css", "src/app/layout.tsx", "src/components/weave-visual.tsx", "src/components/tech-marquee/motion-toggle.tsx", "scripts/audit-ui.mjs", ".github/workflows/ci.yml", "docs/cms.md", "docs/operations/cloudflare.md"]
cover: "/work/weaveward-company-website/interface-preview.png"
coverAlt: "The live Weaveward homepage in a browser window: the headline 'Your business. Every moving part. Woven into one.', two calls to action and the dark capability map that links AI, automation, web apps, mobile apps, IoT and computer vision to the Weaveward mark."
coverCaption: "Actual Weaveward homepage · Captured from the live site, without visitor or enquiry data."
sharingImage: "/work/weaveward-company-website/interface-preview.png"
---

## The challenge

A company website has to answer practical questions quickly: what the team builds, which work is relevant, how a project begins and how to get in touch. It also has to be readable by search engines and AI assistants, stay within a free hosting plan's CPU budget, and let the owner publish without waiting for a developer.

Those answers need one coherent experience on phones and laptops, real project evidence, and an enquiry form whose confirmation states only what actually happened.

## What we built

The Weaveward website brings the company profile, project studies, an insights library and the enquiry journey into one design, served by a single Cloudflare Worker at weaveward.com.

- **Clear service discovery.** Eight service areas, including monthly Dedicated Development Teams, and seven industry pages connect business problems to concrete deliverables and related work
- **Project studies.** Each study walks through the problem, what was built, how it works, the engineering decisions, the design system and the stack by layer
- **An insights library.** More than 100 practical Markdown articles with search, category and tag filters, illustrations and readable detail pages
- **An owner publishing workspace.** A protected CMS edits Markdown with a sanitized preview, image uploads and private drafts. Published changes appear in the blog, sitemap and RSS without rebuilding the website
- **Consent-based enquiries.** A required consent checkbox, origin checks, a honeypot field, schema validation, optional Turnstile and rate limiting protect a contact form that saves each enquiry before showing its reference
- **Search and AI discovery.** Canonical metadata, social previews, a sitemap, RSS and JSON feeds, llms.txt, Markdown twins of public pages and a linked JSON-LD graph, with an IndexNow script that submits the sitemap after a deploy

## How it works

### Build the content once

Repository Markdown for articles and project studies is compiled to JSON and rendered to sanitized HTML during the build. OpenNext packages the Next.js 16 App Router application into one Worker, with prerendered pages stored as Workers Static Assets.

### Serve from one Worker

Statically generated pages, such as the project studies and industry pages, return from the static assets cache before Next.js renders anything. Pages that list or show articles render on each request, so a CMS publish appears at once, and the contact API and owner CMS run in the same Worker against one D1 database.

### Publish without a rebuild

The owner signs in at /admin, edits Markdown with a sanitized preview and saves a draft or publishes. Each save writes a versioned record to D1, so a published article reaches the blog, sitemap and RSS on the next request.

### Capture the enquiry

The contact form posts to one route handler that checks the origin, validates the fields with Zod and saves the enquiry to D1 before any email is attempted. The receipt shows the reference and whether every notification went out.

## Engineering insights

One Next.js application runs as one Worker, and one D1 database holds enquiries, CMS articles, sessions, login attempts and uploaded images. Route handlers map typed errors to one JSON envelope with a request ID and write redacted structured logs to Workers Logs.

- **Markdown renders at build, not per request.** Workers Free allows 10 ms of CPU per request, so the build renders every repository article and project study to sanitized HTML in one JSON bundle. Only articles the owner publishes through the CMS are rendered at request time
- **The CMS is a versioned override layer.** Repository articles appear in the editor as version-zero seeds, and saving one writes a durable override to D1 without touching the Markdown source. Every save is a compare-and-swap on the version number, so a stale tab gets HTTP 409 instead of overwriting newer work
- **Rate limits are enforced inside the write.** One conditional INSERT saves an enquiry only while the sender has fewer than five saves in the past hour, and a CMS sign-in reserves its attempt the same way before any password derivation. Parallel Worker isolates cannot race past either limit, and both key on a hashed client address, so no raw IP address is stored
- **An enquiry is saved before any email.** The endpoint writes to D1 before calling Resend, with idempotency keys derived from the enquiry reference. A half-configured deployment, such as one Turnstile key without the other, answers service unavailable instead of quietly weakening the checks
- **Markdown twins for AI agents.** Home, company, service, industry, project and article pages each have a Markdown twin at a .md path, and requests that accept text/markdown are rewritten to it with Vary: Accept. llms.txt, a robots.txt with named crawler groups and a linked JSON-LD graph complete the layer

## Design system

The Woven W brand system is a light, editorial company-profile look drawn from the logo: electric blue from the uppercase W marks actions and links, cyan from the lowercase w stays decorative, and ink neutrals carry the text.

- **Colour.** Only brand tokens exist, because Tailwind's default palette is switched off. One electric blue serves every action, a darker link blue serves text links, cyan never carries text, and every text pairing is checked for WCAG AA contrast
- **Typography.** Plus Jakarta Sans, self-hosted as one variable WOFF2 (weights 200 to 800) with an Arial-matched fallback. Fluid clamp() headings scale from 360 px phones to wide screens, and body text is 15 px at 1.65 line height
- **Components.** Hand-built React components with no UI kit: buttons, cards, eyebrows and grids on Tailwind CSS v4 tokens, CSS Modules for page layouts, the Typography plugin for article prose and a custom inline SVG icon set. The woven W is drawn as two SVG strokes, and the owner CMS reuses the same tokens
- **Accessibility.** A skip link, visible focus rings, reduced-motion support and a pausable technology marquee, checked by an axe-core browser audit

## Where this fits

Professional-service businesses need a website that makes their offering understandable, can be found by search engines and AI assistants, and gives interested visitors a clear next step. Explore our [web applications](/services/web-apps) and [business systems](/services/business-systems), or [discuss your company website](/contact).
