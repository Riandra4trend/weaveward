# Cloudflare

The zone `weaveward.com` is on the Free plan. `scripts/cloudflare/zone-setup.mts` applies everything in the first three sections, so the dashboard should only ever be used to look, or to change something the script does not manage.

## Zone settings

| Setting | Value | Why |
|---|---|---|
| Automatic SSL/TLS | Custom | Keeps the mode below pinned instead of letting Cloudflare move it |
| SSL/TLS encryption | Full (strict) | The Worker is the origin today; strict refuses an unverified origin if one is ever added |
| Always Use HTTPS | On | Plain HTTP gets a redirect to HTTPS at the edge |
| Minimum TLS version | 1.2 | Older protocol versions are refused |
| Automatic HTTPS Rewrites | On | Upgrades stray `http://` links in pages that can use HTTPS |
| TLS 1.3 | On | Faster handshakes |
| HTTP/3 (QUIC) | On | Faster connections on mobile networks |
| Early Hints | On | Lets browsers start fetching assets early; works over HTTP/2 and HTTP/3 |
| Email Address Obfuscation | Off | It is on by default and rewrites visible addresses so they only appear after JavaScript runs, which hides the contact addresses from crawlers and AI agents that read the raw HTML. The addresses are public on purpose |

HSTS is sent by the app (`Strict-Transport-Security: max-age=31536000; includeSubDomains` from `next.config.ts` in production), so the zone's own HSTS setting stays off to keep a single source. Compression needs no setting: the Free plan compresses responses automatically.

## AI crawler policy: allow them all

A company website earns work by being found. AI assistants such as ChatGPT search, Claude, Perplexity, Gemini and Copilot answer questions with the pages they can read and link back to them, nothing on the public site is paywalled or paid for by ads, and the copy is written to be quoted. The app's `robots.txt`, `llms.txt`, Markdown twins and JSON-LD serve the same goal, so the zone must not undo them.

| Control | API field | Value | Meaning |
|---|---|---|---|
| Search crawlers | `ai_search` | `disabled` | Allow |
| Agent (assistants acting for a person) | `ai_user` | `disabled` | Allow |
| Training crawlers | `ai_training` | `disabled` | Allow |
| Legacy "Block AI bots" | `ai_bots_protection` | `disabled` | Off |
| AI Labyrinth | `crawler_protection` | `disabled` | Off: no hidden honeypot links for crawlers |
| Managed robots.txt | `is_robots_txt_managed` | `false` | Off |
| Bot Preference Sync | `bot_preference_sync_enabled` | `false` | Off |
| Bot Fight Mode | `fight_mode` | `false` | Off |

Things to know before changing any of these:

- Never set Training to Block or to Block on pages with ads. Since 15 September 2026 those options also block crawlers that serve both search and training, including Googlebot, Bingbot and Applebot, which would take the site out of Google and Bing
- To refuse AI training while staying in search, choose Disallow AI Training instead. It publishes a robots.txt preference and keeps the mixed-use search crawlers
- Managed robots.txt and Bot Preference Sync stay off because, when they have something to say, Cloudflare prepends its own block to `robots.txt`, including `Disallow: /` for GPTBot, ClaudeBot, CCBot, Google-Extended and others and a `Content-signal: ai-train=no` line. The app's `robots.txt` is the single source of truth
- Bot Fight Mode stays off because it challenges automated traffic it cannot verify, cannot be bypassed with WAF rules, and forces JavaScript detections that the site's Content Security Policy would have to allow. The contact form keeps its own defences (honeypot, rate limit and optional Turnstile), and the CMS limits sign-in attempts
- The script sends only the fields the zone's current settings include, then reads them back

### Where to look in the dashboard

- Security > Settings, filtered to Bot traffic: the AI Labyrinth and Bot fight mode switches are both off. The Configure AI bot policies row opens a dialog with Search, Agent and Training (all "Allow (do not block)") and the Enable Bot Preference Sync switch (off). Close that dialog with Cancel when only looking
- Security > Security rules > Custom rules: blocks chosen in AI Crawl Control are enforced by a single custom rule named "AI Crawl Control", and with everything allowed that rule does not exist, so the list shows no such rule. The zone script reports the rule if it finds one
- AI Crawl Control > Crawlers: every crawler should be on Allow. On the Free plan crawlers are matched by user agent and the metrics cover 24 hours, which is enough to confirm GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Googlebot and Bingbot get `200` responses
- Caching > Configuration > Crawler Hints: turn it on. Cloudflare then sends IndexNow notifications when it sees content change, on every plan. It complements `npm run indexnow` rather than replacing it ([seo.md](seo.md))

## www and the apex

The apex is canonical. `www.weaveward.com` has a proxied `AAAA` record pointing at `100::`, a reserved placeholder that only exists so Cloudflare receives the traffic, and a Single Redirect rule sends it on:

- Expression: `(http.host eq "www.weaveward.com")`
- Target: `concat("https://weaveward.com", http.request.uri.path)`, status 301, query string kept

The redirect happens at the edge in one hop for both HTTP and HTTPS and never reaches the Worker. The Worker answers only on `weaveward.com`, and `workers_dev` is `false` in `wrangler.jsonc`, so no duplicate copy of the site exists on a `workers.dev` address.

## Email Routing stays off on the apex

Zoho Mail needs its own MX records on `weaveward.com`. Cloudflare Email Routing replaces the apex MX records with `route1`, `route2` and `route3.mx.cloudflare.net`, locks them, and cannot work alongside an external mail server, so it stays off. The zone script warns when it finds those records. [email.md](email.md) has the mail setup.

## Free plan limits

| Product | Limit that matters here |
|---|---|
| Workers requests | 100,000 a day, reset at 00:00 UTC; Error 1027 beyond that. Requests for static files are free and unlimited |
| Workers CPU | 10 ms of CPU time per request; Error 1102 when exceeded, with occasional overruns tolerated |
| Workers memory and size | 128 MB memory; 64 MiB uncompressed Worker size; 50 subrequests per request |
| D1 | 500 MB per database, 5 GB in total, 5 million rows read and 100,000 rows written a day, 50 queries per request, 7 days of Time Travel |
| Workers Logs | 200,000 log events a day, kept for 3 days |
| Single Redirects | 10 rules per zone (one is used) |

## CPU budget, and when to buy Workers Paid

The Free plan allows 10 ms of CPU per request. Rendering a Next.js page can take longer than that, so `open-next.config.ts` uses OpenNext's static assets incremental cache with cache interception: pages prerendered at build time are read from the Worker's static assets and returned before Next.js renders anything, which costs very little CPU.

That cache is read-only. A prerendered page changes only with the next deploy, so every page that shows CMS content renders on each request instead: the home page and service pages (which list articles), the insights library, every article with its category and tag pages, the sitemap and the feeds. They stay correct the moment the owner publishes, but each one spends real CPU. A new page that reads CMS data must also render on request (the existing ones call `connection()`), or it would keep serving its build-time copy.

The machine-readable files follow the same split and are kept cheap. `robots.txt`, `llms.txt`, `llms-full.txt` and the Markdown twins of the home, about, contact, legal, service, industry and project pages are generated at build time (`force-static`) and cost almost nothing to serve. The sitemap, `/blog/rss.xml`, `/blog.md` and the article twins (`/blog/<slug>.md`) run on request but only read the build-time article list and the CMS overrides: they never render Markdown, and an article twin serves the article's original Markdown source. `/feed.json` is the one feed that sends full article HTML; it reuses the prerendered HTML and only renders the articles the owner published through the CMS, like the article pages do.

How to tell whether the Free plan is enough:

- Symptom: visitors see Cloudflare Error 1102 (Worker exceeded resource limits), or Workers Logs shows the `exceededCpu` outcome
- Measure: Workers & Pages > weaveward > Observability. Query the invocation logs and compare `$workers.cpuTimeMs` by URL, looking at the P99 for `/`, `/blog` and article pages. `npx wrangler tail weaveward --format pretty` shows the outcome of each live request
- Decide: if requests regularly come close to 10 ms, or Error 1102 appears at all, move to Workers Paid at $5 a month (10 million requests and 30 million CPU milliseconds included, 30 seconds of CPU per request by default). Upgrade from the Workers plans page in the dashboard (reached from Workers & Pages); nothing in the repository changes

## Markdown for Agents needs the Pro plan

Cloudflare can convert HTML to Markdown at the edge when a client sends `Accept: text/markdown`, but only on Pro and higher plans. On Free the app does this itself: pages have Markdown twins at the same path plus `.md` (the home page is `/index.md`), a request for an HTML page that accepts `text/markdown` is rewritten to its twin, `/llms.txt` lists the twins, and every page carries JSON-LD in `<script type="application/ld+json">` for search engines and AI assistants ([seo.md](seo.md)).

## Headers

- `public/_headers` applies only to static asset responses: `/_next/static/*` is cached for a year as immutable, and `/brand/*` for a day with a week of `stale-while-revalidate`
- Pages and route handlers get their headers from `next.config.ts` (Content Security Policy, HSTS in production, frame and content-type protection, `Vary: Accept` on pages with a Markdown twin, and `X-Robots-Tag` on `/admin`, `/api/`, `/health` and `/contact/thank-you`) and from the route code, because `_headers` never applies to responses the Worker generates
- The Content Security Policy allows inline scripts because statically rendered Next.js pages need their inline hydration scripts; a nonce-based policy would force every page to render on request. Markdown is sanitised before it becomes HTML, which is what makes this baseline acceptable

## Build settings in next.config.ts

- Cache Components and Partial Prefetching stay disabled. In this Next.js version their cache cancellation can hang the Cloudflare `workerd` runtime ([Next.js issue #94880](https://github.com/vercel/next.js/issues/94880)), so pages use the older static and dynamic rendering model
- The Turbopack rule sends only `globals.css` (the Tailwind entry) through `@tailwindcss/turbopack`. Rewriting every `*.module.css` file the same way removes its scoped class exports and breaks the page-specific layouts
- `htmlLimitedBots` replaces the Next.js default list with the defaults plus the AI crawlers, so those crawlers always get the page metadata in `<head>` instead of streamed into `<body>`
- A `www.weaveward.com` request that still reaches the Worker is redirected to the apex with a permanent redirect, as a second line behind the Cloudflare redirect rule, and `/articles` redirects to `/blog`
