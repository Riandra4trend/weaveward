# Operations

How the Weaveward website gets from this repository to `https://weaveward.com`, stays healthy there, and stays visible to search engines and AI assistants.

| Document | Answers |
|---|---|
| [deployment.md](deployment.md) | How to go from today's repository to a live site, how to check it and how to roll it back |
| [cloudflare.md](cloudflare.md) | What the Cloudflare zone is set to and why: AI crawler policy, Free plan limits, the CPU budget |
| [email.md](email.md) | How the six `@weaveward.com` addresses run on Zoho Mail, and how the website sends its own notifications |
| [credentials.md](credentials.md) | Every login and secret, where it lives, what it allows and how to rotate it |
| [logging.md](logging.md) | What the Worker logs, where to read it, what is redacted and how to follow one request |
| [seo.md](seo.md) | Search Console, Bing Webmaster Tools, IndexNow and the checks for search engines and AI crawlers |

## The platform at a glance

| Piece | What it is |
|---|---|
| Hosting | One Cloudflare Worker named `weaveward`, built from the Next.js app by OpenNext and served on `https://weaveward.com` through a Workers custom domain |
| Static files | Workers static assets from `.open-next/assets`: `public/`, the hashed `_next/static` bundles and the prerendered pages that OpenNext's static assets cache serves without rendering |
| Database | D1 database `weaveward-leads` on the `LEADS_DB` binding, holding enquiries and the owner CMS |
| DNS and edge | The Cloudflare zone `weaveward.com` on the Free plan. `www` redirects to the apex at the edge |
| Email | Zoho Mail for the mailboxes on `weaveward.com`; Resend for website notifications from `send.weaveward.com` |
| Logs | Workers Logs, enabled in `wrangler.jsonc` |

## Commands

On Windows without `make`, use the npm script in the second column.

| make | npm | What it does |
|---|---|---|
| `make cf-build` | `npm run build:cloudflare` | Builds the Worker into `.open-next` |
| `make cf-preview` | `npm run preview:cloudflare` | Runs the built Worker locally with local D1 and `.dev.vars` |
| `make cf-deploy` | `npm run deploy:cloudflare` | Uploads and deploys the built Worker. Run it in an interactive terminal |
| `make cf-zone` | `npm run cloudflare:zone` | Plans the zone, AI crawler, redirect and email DNS settings; add `ARGS=--apply` (make) or `-- --apply` (npm) to write them |
| `make db-migrate-remote` | `npm run db:migrate:remote` | Applies D1 migrations to the remote database |
| `make indexnow` | `npm run indexnow` | Plans an IndexNow submission of the sitemap URLs after a deploy; add `ARGS=--apply` (make) or `-- --apply` (npm) to send it |
| `make cf-bootstrap` | `npm run cloudflare:bootstrap` | Plans the D1 database, remote migrations and Worker secrets; add `--apply` to make them |

Both Cloudflare scripts only plan by default. Nothing changes until `--apply`, every write reads the current state first, and re-running them is safe.

## What only the owner can do

No script in this repository logs in anywhere or spends money. These steps need a person:

- Signing in: `npx wrangler login` with Google as `riandradiva18@gmail.com`, the Cloudflare dashboard, Zoho, Resend, Google Search Console and Bing Webmaster Tools
- Changing the nameservers (and DNSSEC) at the registrar where `weaveward.com` was bought, unless it was bought through Cloudflare Registrar
- Signing up for Zoho Mail and creating the mailboxes, groups and DKIM key
- Creating the scoped Cloudflare API token that `scripts/cloudflare/zone-setup.mts` uses
- Deciding to pay for Workers Paid ($5 a month) if pages start failing with Error 1102
