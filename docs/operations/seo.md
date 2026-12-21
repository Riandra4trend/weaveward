# Search and AI discovery

The site is built to be read by search engines and AI assistants: server-rendered pages, a sitemap and two feeds, `robots.txt` that admits every crawler, `/llms.txt` and `/llms-full.txt`, Markdown twins of every public page, and a linked JSON-LD graph on every page. This document says what each machine-readable file is, how to check it, and covers the accounts that sit outside the code. Do the account steps after the site is live on `https://weaveward.com` ([deployment.md](deployment.md)).

## What the site publishes for machines

| URL | What it is | Rendered |
|---|---|---|
| `/robots.txt` | A `*` group plus one group each for Googlebot, Bingbot, Applebot, Applebot-Extended, Google-Extended, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Amazonbot, DuckAssistBot, meta-externalagent, MistralAI-User and CCBot. Every group allows the site, repeats every `Disallow` line (a crawler with its own group ignores `*`) and carries `Content-Signal: search=yes, ai-input=yes, ai-train=yes`. It lists the sitemap and the RSS feed | At build time |
| `/sitemap.xml` | Every public page. Articles carry their real last modified date, articles and project studies carry their image, privacy and terms carry their review date, and each article category hub carries the newest change among its articles. The marketplace home, catalog and licenses pages are listed, plus every published marketplace product with its last update and thumbnail; when the marketplace database is unavailable the products are left out and the rest of the sitemap still renders. No `changefreq` or `priority`, which Google and Bing ignore. Noindex pages such as `/contact/thank-you` are left out | On request, without rendering Markdown |
| `/blog/rss.xml` | RSS 2.0 with every article | On request |
| `/feed.json` | JSON Feed 1.1 (`application/feed+json`) with the 50 newest articles and their full HTML | On request |
| `/llms.txt` | The [llms.txt](https://llmstxt.org/) index: an H1, a summary, what Weaveward does and the four contact addresses, then lists of the company pages, the nine services, the seven industries, every project study with its stage, the technology list, the marketplace pages, the 30 newest articles and the machine-readable resources. An `Optional` section holds the remaining articles and the legal pages. Every entry links to the page's Markdown twin, except the marketplace entries, which link to their HTML pages because the marketplace has no twins | At build time |
| `/llms-full.txt` | One Markdown document with the company overview, every service and industry page, every project study, the marketplace links and every repository article. It is a common convention, not part of the llms.txt proposal | At build time |
| `<page>.md` | The Markdown twin of every public page: `/index.md` for the home page, `/about.md`, `/services/web-apps.md`, `/work/<slug>.md`, `/blog/<slug>.md` and so on. Articles serve their original Markdown source; the other pages are built from the structured content. Article category hubs have no twin yet and advertise none. Each response sends `Content-Type: text/markdown; charset=utf-8` and `Link: <html-url>; rel="canonical"` so search engines keep the HTML page as the canonical one | Static pages at build time; articles and the article index on request, so CMS changes show at once |
| `/<key>.txt` | The IndexNow key file | Static file |

Pages also answer content negotiation: a request for an HTML page whose `Accept` header contains `text/markdown` gets the Markdown twin, and every negotiable page sends `Vary: Accept` together with the router headers Next.js varies on. That header comes from `next.config.ts`, which OpenNext applies on top of the page response on Cloudflare; a local `next start` replaces the page `Vary` header with its own, so check this one against the deployed site. Each page advertises its twin, the RSS feed, the JSON Feed and `llms.txt` with `<link rel="alternate">`, and the layout adds `<link rel="describedby" href="https://weaveward.com/llms.txt">`.

## Article categories and filtered views

Each article category has an indexable hub at `/blog/category/<slug>`: its own title, a description from `src/content/article-categories.ts` (a category created in the CMS without an entry there gets a generic sentence), a self-referencing canonical, a `CollectionPage` listing its articles and a sitemap entry. Article breadcrumbs and category chips link to the hub.

Filtered views of `/blog` (`?search=`, `?tag=`, `?service=` and any combination) send `noindex, follow`, because they repeat the library and Google should not index each combination. Search Console lists them under "Excluded by 'noindex' tag", which is intended. A query that names only a known category, such as `/blog?category=ai`, redirects permanently (308) to its hub. `/blog/tag/<tag>` still redirects to the filtered `/blog?tag=` view.

Private paths stay out of indexes twice: `robots.txt` disallows `/admin`, `/api/`, `/contact/thank-you` and `/health`, and the same paths send `X-Robots-Tag`. Public CMS images under `/api/cms-media/` are the exception: they are allowed and indexable because articles use them as their images.

## Structured data

Every page carries JSON-LD in `<script type="application/ld+json">`, and the nodes link to each other with stable `@id` values:

- The layout publishes the `Organization` (`https://weaveward.com/#organization`: logo, the four contact points, area served, slogan, the services and tools it knows about) and the `WebSite` (`https://weaveward.com/#website`)
- Each page adds its own node at `<url>#webpage`: `WebPage` for the home page, `AboutPage`, `ContactPage`, and `CollectionPage` with an `ItemList` for the services, industries, work and articles listings
- Service pages add a `Service` and the `FAQPage` for the questions shown on the page. Project studies add a `CreativeWork` about a `SoftwareApplication`, with no ratings or offers. Articles add a `BlogPosting` with dates in Jakarta time, and a `FAQPage` when the article has a visible FAQ section
- Breadcrumbs publish a `BreadcrumbList` at `<url>#breadcrumb`, which the page node references

Structured data must describe what is visible on the page; anything else is a policy problem, not a ranking trick.

## How to validate

Run these against production after a release that touches templates, or against a local production build (`npm run build`, then `npx next start -p 3200`, and replace the origin):

- `curl.exe -s https://weaveward.com/robots.txt` shows the groups above and no `# BEGIN Cloudflare Managed content` block. If that block appears, managed robots.txt or Bot Preference Sync was switched on; run `npm run cloudflare:zone -- --apply` to switch it off again
- `curl.exe -s https://weaveward.com/llms.txt` starts with `# Weaveward`; `curl.exe -sI https://weaveward.com/llms-full.txt` answers `200` with `text/plain`
- `curl.exe -sI https://weaveward.com/services/web-apps.md` answers `200` with `text/markdown` and the `Link` canonical header, and `curl.exe -s -H "Accept: text/markdown" https://weaveward.com/` returns the home page twin
- `curl.exe -s https://weaveward.com/feed.json` parses as JSON with `"version": "https://jsonfeed.org/version/1.1"`
- Rich Results Test (search.google.com/test/rich-results) shows what Google can use from a page; check the home page, a service page, a project study and an article. FAQ rich results were retired on 7 May 2026, so FAQ markup shows no result there but does no harm
- validator.schema.org checks the full JSON-LD graph against schema.org, including types Google does not use
- In Chrome DevTools, the Lighthouse panel has an experimental Agentic Browsing category whose llms.txt audit passes when `/llms.txt` answers 200

## Google Search Console

1. Sign in at search.google.com/search-console and add a property of type Domain for `weaveward.com`. A Domain property covers `https`, `http`, the apex and `www` together, and can only be verified by DNS
2. Copy the TXT value Search Console shows (`google-site-verification=...`). If it offers to verify through Cloudflare automatically, accept; otherwise add it in the Cloudflare dashboard under DNS > Records as type TXT, name `@`, and choose Verify
3. Keep the TXT record for good. Google checks it again from time to time and drops the verification when it disappears
4. Under Sitemaps, submit `https://weaveward.com/sitemap.xml` and `https://weaveward.com/blog/rss.xml`. Google accepts RSS as a sitemap, which surfaces new articles faster
5. Use URL Inspection on the home page and one article, and request indexing for each

`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` exists only for the alternative meta tag method on a URL-prefix property: set it in the build shell and the layout renders `<meta name="google-site-verification">`. When it is empty no tag is rendered. The DNS method needs nothing in the build.

## Bing Webmaster Tools

1. Sign in at bing.com/webmasters. The quickest route is to import the site from Google Search Console once step 1 above is done. Otherwise add `https://weaveward.com` and verify with the DNS option Bing offers (a CNAME record whose name Bing gives you, pointing to `verify.bing.com`), or with the meta tag: set `NEXT_PUBLIC_BING_SITE_VERIFICATION` and rebuild, and the layout renders `<meta name="msvalidate.01">`
2. Submit the same sitemap and RSS feed
3. The IndexNow section then shows the URLs received from `npm run indexnow -- --apply` and from Cloudflare Crawler Hints. Bing's AI Performance report shows when Copilot cites the site

## IndexNow

IndexNow tells Bing, Yandex, Seznam, Naver, Yep, the Internet Archive and Amazon that URLs changed; one submission is shared with all of them. Google does not take part, which is why the Search Console sitemap still matters.

- The key is public by design and lives in the repository: `INDEXNOW.KEY` in `src/shared/indexnow.ts`, served from `public/<key>.txt`, a file that holds only the key. Check it after a deploy with `curl.exe -s https://weaveward.com/<key>.txt`
- `npm run indexnow` (`make indexnow`) reads `https://weaveward.com/sitemap.xml`, keeps the URLs on `weaveward.com` and prints the planned submission without sending anything. Add `-- --apply` (`make indexnow ARGS=--apply`) to POST them to `https://api.indexnow.org/indexnow` with the host, the key and the key file location, in batches of up to 10,000 URLs. `--base-url <origin>` reads the sitemap from another origin, for example a local production build
- The script prints the meaning of each response: 200 submitted, 202 received while the key is still being validated, 400 bad format, 403 key file missing or not matching, 422 a URL is not on the host, 429 wait before trying again
- Run it after every deploy and after publishing or changing articles in the CMS. Cloudflare Crawler Hints, switched on as [cloudflare.md](cloudflare.md) describes, also sends IndexNow notifications automatically when it sees content change
- To rotate the key, generate a new one with `node -e "console.log(require('node:crypto').randomBytes(16).toString('hex'))"`, rename the file in `public/`, update `src/shared/indexnow.ts`, deploy and submit again

## AI assistants and crawlers

- In the Cloudflare dashboard, AI Crawl Control > Crawlers should show GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot, Googlebot and Bingbot with allowed requests and `200` responses. The Free plan keeps 24 hours of these metrics
- Pages render their metadata in `<head>` for the crawlers listed in `htmlLimitedBots` in `next.config.ts` (the Next.js defaults plus the AI crawlers), so crawlers that do not run JavaScript never miss titles, descriptions or canonical links
- The user agent checks in [deployment.md](deployment.md), step 8, confirm no WAF rule blocks these crawlers

Search and AI visibility take weeks to build and nothing here guarantees indexing or rankings. Google says it ignores `llms.txt`, and none of the major AI search products documents using it or `Content-Signal`; they cost little and help agents and coding tools that do read them.
