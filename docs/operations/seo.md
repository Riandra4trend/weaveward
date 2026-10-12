# Search and AI discovery

The site is built to be read by search engines and AI assistants: server-rendered pages, a sitemap and RSS feed, `robots.txt` that admits every crawler, `/llms.txt`, Markdown twins of pages, and JSON-LD on every page. This document covers the accounts and checks that sit outside the code. Do these after the site is live on `https://weaveward.com` ([deployment.md](deployment.md)).

## Google Search Console

1. Sign in at search.google.com/search-console and add a property of type Domain for `weaveward.com`. A Domain property covers `https`, `http`, the apex and `www` together, and can only be verified by DNS
2. Copy the TXT value Search Console shows (`google-site-verification=...`). If it offers to verify through Cloudflare automatically, accept; otherwise add it in the Cloudflare dashboard under DNS > Records as type TXT, name `@`, and choose Verify
3. Keep the TXT record for good. Google checks it again from time to time and drops the verification when it disappears
4. Under Sitemaps, submit `https://weaveward.com/sitemap.xml` and `https://weaveward.com/blog/rss.xml`. Google accepts RSS as a sitemap, which surfaces new articles faster
5. Use URL Inspection on the home page and one article, and request indexing for each

`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` exists only for the alternative meta tag method on a URL-prefix property. The DNS method needs nothing in the build.

## Bing Webmaster Tools

1. Sign in at bing.com/webmasters. The quickest route is to import the site from Google Search Console once step 1 above is done. Otherwise add `https://weaveward.com` and verify with the DNS option Bing offers (a CNAME record whose name Bing gives you, pointing to `verify.bing.com`), or with the meta tag through `NEXT_PUBLIC_BING_SITE_VERIFICATION` and a rebuild
2. Submit the same sitemap and RSS feed
3. The IndexNow section then shows the URLs received from `npm run indexnow` and from Cloudflare Crawler Hints. Bing's AI Performance report shows when Copilot cites the site

## IndexNow

IndexNow tells Bing, Yandex, Seznam, Naver, Yep, the Internet Archive and Amazon that URLs changed; one submission is shared with all of them. Google does not take part, which is why the Search Console sitemap still matters.

- The key is `INDEXNOW_KEY`: 8 to 128 characters of letters, digits and dashes. Generate one with `node -e "console.log(require('node:crypto').randomBytes(16).toString('hex'))"`, put it in `.env.local` (it is public by design) and deploy
- The site serves the key as a text file at `https://weaveward.com/<key>.txt`; check it with `curl.exe -s https://weaveward.com/<key>.txt`
- `npm run indexnow` (`make indexnow`) submits every URL in the sitemap to `https://api.indexnow.org/indexnow` together with the host, the key and the key file's location. HTTP 200 and 202 mean accepted; 403 means the key file is missing or does not match; 422 means a URL is not on `weaveward.com`; 429 means wait before trying again
- Run it after every deploy and after publishing or changing articles in the CMS. Cloudflare Crawler Hints, switched on as [cloudflare.md](cloudflare.md) describes, also sends IndexNow notifications automatically when it sees content change
- The submission script lives in `scripts/indexnow-submit.mts`; its own output and help are the reference for its options

## Structured data

Check one page of each kind after every release that changes templates: the home page, a service page, a work page and an article.

- Rich Results Test (search.google.com/test/rich-results) shows what Google can use from the page. FAQ rich results were retired on 7 May 2026, so FAQ markup shows no result there but does no harm
- validator.schema.org checks the full JSON-LD graph against schema.org, including types Google does not use
- Structured data must describe what is visible on the page; anything else is a policy problem, not a ranking trick

## AI assistants and crawlers

- `curl.exe -s https://weaveward.com/robots.txt` should show the app's own rules and no `# BEGIN Cloudflare Managed content` block. If that block appears, managed robots.txt or Bot Preference Sync was switched on; run `npm run cloudflare:zone -- --apply` to switch it off again
- `curl.exe -s https://weaveward.com/llms.txt` should start with `# Weaveward` and list the site's main pages with absolute `https://weaveward.com` links
- In Chrome DevTools, the Lighthouse panel has an experimental Agentic Browsing category whose llms.txt audit passes when `/llms.txt` answers 200 (a 404 counts as not applicable and a server error fails)
- In the Cloudflare dashboard, AI Crawl Control > Crawlers should show GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot, Googlebot and Bingbot with allowed requests and `200` responses. The Free plan keeps 24 hours of these metrics
- The user agent checks in [deployment.md](deployment.md), step 8, confirm no WAF rule blocks these crawlers

Search and AI visibility take weeks to build and nothing here guarantees indexing or rankings. Google says it ignores `llms.txt`, and none of the major AI search products documents using it; it costs little and helps agents and coding tools that do read it.
