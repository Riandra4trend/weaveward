# Weaveward company website

The Weaveward company website: Next.js 16 App Router, React 19, TypeScript and Tailwind CSS v4, deployed to Cloudflare Workers through OpenNext, with Cloudflare D1 for enquiries and the owner CMS. The company profile includes the home page, nine services (including Website development and monthly Dedicated Development Teams), seven industries, forty-eight project studies, about, contact and legal pages. The insights library preserves 39 existing articles and adds 72 practical guides and a 15-part engineering series, for 126 in total. A protected owner CMS edits articles, uploads thumbnails, previews drafts and publishes immediately.

Before changing code, read [AGENTS.md](AGENTS.md) and the TypeScript conventions in `.claude/skills/ts-conventions/SKILL.md`. The Next.js version in this repository ships its own documentation in `node_modules/next/dist/docs/`; read the relevant guide before touching framework code.

## Run locally

You need Node.js 24 (the version CI uses) and npm. Commands below are for PowerShell; where `make` is available, `make install` and `make dev` do the same.

```powershell
npm ci
if (-not (Test-Path -LiteralPath .env.local)) { Copy-Item -LiteralPath .env.example -Destination .env.local }
npm run dev
```

Open <http://localhost:3000> and stop with `Ctrl+C`. If port 3000 is taken, Next.js picks another port and prints it. Never overwrite an existing `.env.local` with the example.

`.env.example` sets `NEXT_PUBLIC_SITE_URL=https://weaveward.com`, which also works for local development: canonical links simply point at production. If you change it to `http://localhost:3000` while working, change it back (or remove it) before a production build, because `NEXT_PUBLIC_*` values are compiled in.

For the article CMS, run `npm run cms:setup -- --generate`, restart the development server and open <http://localhost:3000/admin>. The setup keeps existing private values and saves the generated owner password in the ignored `.data/admin-credentials.txt`. [The CMS guide](docs/cms.md) covers storage, authentication, publishing and Cloudflare.

For a production Node server, run `npm run build` and then `npm start`.

## Commands

Every command is a `make` target that delegates to an npm script; on Windows without `make`, use the npm column. `make help` lists the targets.

| make | npm | What it does |
|---|---|---|
| `make install` | `npm ci` | Installs dependencies from the lockfile |
| `make dev` | `npm run dev` | Runs the site on port 3000 |
| `make build` | `npm run build` | Production Next.js build |
| `make start` | `npm start` | Serves the production build on port 3000 |
| `make content` | `npm run content` | Regenerates `src/content/generated.json` from `content/` |
| `make portfolio-export` | `npm run portfolio:export` | Exports the company portfolio PDF, standalone HTML, and public PDF copy |
| `make check` | `npm run check` | Biome format and lint check |
| `make lint` | `npm run lint` | Biome lint only |
| `make format` | `npm run format` | Biome formatting, written in place |
| `make typecheck` | `npm run typecheck` | TypeScript without emitting |
| `make test` | `npm test` | Vitest unit tests (`src/**/*.test.ts`) |
| `make test-content` | `npm run test:content` | Audits every internal link in the generated content |
| `make test-browser` | `npm run test:browser` | Browser smoke tests against `BASE_URL` |
| `make test-ui` | `npm run test:ui` | Accessibility and layout checks against `BASE_URL` |
| `make test-cms-browser` | `npm run test:cms-browser` | Owner CMS browser checks against a local server |
| `make ci` | The five commands under Quality checks | Everything CI runs |
| `make cf-build` | `npm run build:cloudflare` | Builds the Cloudflare Worker with OpenNext |
| `make cf-preview` | `npm run preview:cloudflare` | Runs the built Worker locally |
| `make cf-deploy` | `npm run deploy:cloudflare` | Deploys the built Worker; run it in an interactive terminal |
| `make cf-zone` | `npm run cloudflare:zone` | Plans (or with `--apply`, applies) the Cloudflare zone, AI crawler, redirect and email DNS settings |
| `make db-migrate-local` | `npm run db:migrate:local` | Applies D1 migrations to the local Wrangler database |
| `make db-migrate-remote` | `npm run db:migrate:remote` | Applies D1 migrations to the remote database |
| `make cms-setup` | `npm run cms:setup` | Creates local owner CMS credentials |
| `make indexnow` | `npm run indexnow` | Plans an IndexNow submission of the sitemap URLs; add `-- --apply` to send it after a deploy |
| `make cf-bootstrap` | `npm run cloudflare:bootstrap` | Plans (or with `--apply`, creates) the D1 database, remote migrations and Worker secrets |

## Quality checks

Run what CI runs before pushing: `make ci`, or on Windows:

```powershell
npm run check
npm run typecheck
npm test
npm run test:content
npm run build
```

- Biome formats and lints the TypeScript sources and scripts; `npm run format` fixes formatting
- TypeScript checks the whole project, scripts included
- Vitest runs the unit tests in `src/**/*.test.ts`; `npm run test:watch` keeps them running while you work
- The content audit checks every internal link across services, industries, studies and articles
- lefthook runs Biome, the typecheck and the unit tests before every push

The browser checks need a running server (`npm run dev`, or `npm run build` then `npm start`) and use the installed Microsoft Edge:

```powershell
npm run test:browser
npm run test:ui
npm run test:cms-browser
```

They default to `http://localhost:3000`; set `$env:BASE_URL = 'http://localhost:3001'` first for another port, or `$env:BASE_URL = 'https://weaveward.com'` to run the browser and UI checks against production. The CMS browser check is restricted to a local host, uses the ignored owner credential file and removes its synthetic article afterwards. The optional `RUN_CONTACT_FIXTURE=1` UI test saves and removes one synthetic enquiry: run it only against an unconfigured local Node development server using the default `.data/leads` directory, with email delivery and Turnstile disabled. Automated accessibility results supplement manual visual review.

## Company facts and content

The [company portfolio PDF](docs/portfolio/README.md) is available at `/portfolio/Weaveward-Portfolio.pdf` after deployment. Its editable source and reference outputs stay in `docs/portfolio/`; `npm run portfolio:export` refreshes the public copy in `public/portfolio/` together with the reference PDF.

The project inventory and GitHub publication record are documented in [the project catalog](docs/project-catalog.md). The portfolio includes eleven local owned projects and integrations and IT Skill Meter as a credited prior team collaboration. Upstream CVAT is a dependency of the custom auto-labelling integration, not claimed as our product.

Eighteen of the studies cover the [Weaveward Showcase](https://github.com/Riandra4trend/weaveward-showcase): fifteen concept websites (five e-commerce stores, two travel booking platforms, five business websites and three 3D product sites) and three business apps (a POS ERP, a CRM and a sales ERP), each live on GitHub Pages with fictional brands and data. Their studies add a live demo link, the source link, a page designs viewer with every page captured at laptop, iPad and phone widths, and a search and AI discovery panel that lists the JSON-LD types on each page and links the demo's `llms.txt`, `llms-full.txt`, sitemap and `robots.txt`. The captures, cover screens and study front matter come from `scripts/capture.mjs` and `scripts/export-weaveward.mjs` in that repository. The Website development service page lists these studies by group with links to each case study and live demo.

Each project study opens with a distinct 4:3 cover that shows the product itself, in a browser window or on phones. Twelve covers frame screens captured from the running apps, the same reviewed captures their galleries publish; Studio Undangan's frames three phones captured from a locally built invitation for a fictional couple pictured in Pexels stock photos; and the Weaveward cover frames a capture of the live homepage. Twelve more frame screens recreated in `scripts/previews/screens/` from each product's own layout, components and design tokens with synthetic demo data; Rukisa's combines parts of two of its real pages, and Venue & Decor Visualizer's is a concept built from its components and data model, because its event pages are not built yet. Each caption names the kind of image. Artly keeps the architecture diagram supplied with its study. `scripts/previews/covers.mjs` chooses each cover's screens, title and backdrop tint, and designed screens render offline with the fonts bundled in `scripts/previews/fonts/`. Besides the `browser` and `phones` layouts, a `devices` layout shows one product on a laptop, a tablet and a phone together, taking a 1440x900, an 820x1180 and a 390x844 screen in that order. The eighteen showcase studies use it with viewport screenshots of each live demo's first page, and Nusa ERP uses it with its home page captured from the app running locally on synthetic demo data. Finly's synthetic receipts and Retail's simulator scenes remain in their evidence galleries. Regenerate covers with `node scripts/generate-project-previews.mjs` (add `--only <slug>` for one project), then `node --import tsx scripts/generate-content.mts`. Category illustrations can be regenerated with `node scripts/generate-editorial-art.mjs`.

- `src/content/site.ts`: company identity, the three public contact addresses, address, social profiles, contact person and office hours. Blank phone, email or address fields hide their buttons; no client or contact facts are fabricated
- `content/work`: the forty-eight project studies. Only publish client identities, claims and images you are authorised to use
- `content/articles`: the 126 source articles. Repository changes need a content generation or build step. Owner CMS changes are durable runtime overrides and publish immediately without rebuilding; drafts and deleted overrides hide their source articles
- `.env.local`: local configuration. Values beginning with `NEXT_PUBLIC_` are embedded at build time

The content expansion and source-preservation evidence are in [the editorial audit](docs/seo-content-audit.md). At the owner’s request, the 72 guides written on 12 October 2026 carry publication dates spread between 8 January 2024 and 7 October 2026 (one per day, never earlier than the sources they cite); their `updated` date remains 12 October 2026, when they were last edited. The same rule applies to the 15-part engineering series written on 12 November 2026: its publication dates fall between 14 October and 12 November 2026, never earlier than the project each article describes, and every backdated article keeps `updated` at 12 November 2026. Search indexing and rankings are not guaranteed.

For search engines and AI assistants the site publishes `robots.txt` with explicit groups for the main search and AI crawlers and a `Content-Signal` line, a sitemap with article dates and images, an RSS feed and a JSON Feed, `/llms.txt` and `/llms-full.txt`, a Markdown twin of every public page at its address plus `.md` (also served to requests that accept `text/markdown`), and a linked JSON-LD graph on every page. Repository content is rendered at build time so these stay within the Workers Free CPU budget. [The search and AI discovery guide](docs/operations/seo.md) explains each file, how to validate it and how to submit URLs to IndexNow.

The site publishes `sales@`, `partnership@` and `support@weaveward.com`; they must exist in Zoho Mail before launch ([email setup](docs/operations/email.md)). Privacy and terms pages are drafts requiring business and legal review.

## Contact form and saved leads

`POST /api/leads` validates required fields and consent on the server, rejects a filled honeypot, limits request size, accepts only same-origin JSON submissions, and allows five saved enquiries per rolling hour per client network address. The raw IP address is not saved in the lead record; a salted hash is used for the limit. Attribution stores only the source pathname and recognised UTM keys.

With normal `next dev` or `next start`, enquiries are saved in **`.data/leads/<reference>.json`**. This is durable across restarts, private to the server, and excluded from Git. `LEADS_DATA_DIR` can point to another persistent private directory. The filesystem implementation supports a single Node server process; use D1 or another shared database when scaling to multiple processes or hosts. Do not use ephemeral serverless filesystems for production leads.

By default, the local Node development server shares one rate-limit bucket because the request API does not expose a trusted socket address. `TRUST_PROXY=true` enables `x-forwarded-for` only for deployments behind a trusted reverse proxy that replaces this header. Never trust client-supplied forwarding headers directly. In Node production, lead capture requires both a private `LEAD_IP_SALT` and `TRUST_PROXY=true` behind that correctly configured reverse proxy; without them the endpoint returns service unavailable instead of weakening the rate limit.

Review local enquiries in PowerShell:

```powershell
Get-ChildItem .data/leads/*.json | ForEach-Object {
  Get-Content -Raw -LiteralPath $_.FullName | ConvertFrom-Json
} | Select-Object id, name, company, email, service, createdAt
```

Restrict directory access and backups to the responsible team. For a verified deletion request, remove that enquiry's exact JSON file and handle retained backups according to the agreed retention policy. No public endpoint exposes lead records. An authenticated lead inbox, CSV export, scheduled retention cleanup and automatic backups are outside this release.

On Cloudflare, enquiries live in D1. Inspect them in the Cloudflare D1 console or with an authorised `npx wrangler d1 execute LEADS_DB --remote` query against `weaveward_leads`. Leads are stored as JSON in `payload_json`; `id`, `status`, `created_at` (milliseconds) and `ip_hash` are separate columns. Deletion must match a verified exact enquiry ID.

### Optional email and bot protection

Set all three variables to send a notification to the team and an acknowledgement to the visitor through Resend:

```dotenv
RESEND_API_KEY=your-private-api-key
LEAD_EMAIL_FROM="Weaveward <website@send.weaveward.com>"
LEAD_NOTIFICATION_EMAIL=sales@weaveward.com
```

The sender domain `send.weaveward.com` must be verified in Resend; [the email guide](docs/operations/email.md) has the DNS records. The API saves the enquiry before attempting email delivery. Without configuration, or if the provider fails, the enquiry remains saved and the success page says only that it has been saved. Delivery is not guaranteed and there is no retry queue.

To enable Turnstile, set both `NEXT_PUBLIC_TURNSTILE_SITE_KEY` before building and the server-side `TURNSTILE_SECRET_KEY`. With neither configured, the honeypot and rate limiting still work. A partial configuration returns service unavailable.

## Deploying to Cloudflare

The site runs as one Cloudflare Worker built by OpenNext, on the apex custom domain `https://weaveward.com`, with D1 for enquiries and the CMS, Workers static assets for files and prerendered pages, and Workers Logs. `www.weaveward.com` redirects to the apex at Cloudflare's edge. [The deployment runbook](docs/operations/deployment.md) is the full procedure; in short:

1. Put `weaveward.com` on Cloudflare: nothing to do if it was bought through Cloudflare Registrar, otherwise add the site and change the nameservers at the registrar
2. `npx wrangler login`, signing in with Google as `riandradiva18@gmail.com`
3. `npm run cloudflare:bootstrap`, then again with `--apply`: creates the D1 database, writes its ID into `wrangler.jsonc`, applies the migrations and uploads the Worker secrets
4. `npm run build:cloudflare` with `NEXT_PUBLIC_SITE_URL=https://weaveward.com`
5. `npm run deploy:cloudflare` from an interactive terminal
6. `npm run cloudflare:zone`, then `npm run cloudflare:zone -- --apply`, with a scoped API token: SSL/TLS, the AI crawler policy, the `www` redirect and the Zoho email DNS

To preview the Worker locally with local D1 state in `.wrangler/state`:

```powershell
if (-not (Test-Path -LiteralPath .dev.vars)) { Copy-Item -LiteralPath .dev.vars.example -Destination .dev.vars }
npm run db:migrate:local
npm run build:cloudflare
npm run preview:cloudflare
```

To use that same local D1 from `next dev`, set `USE_CLOUDFLARE_BINDINGS=1` and restart Next.js. `.dev.vars` holds local Workers secrets and is excluded from Git.

Adapter notes:

- OpenNext is pinned to 1.20.10. The `postinstall` and `prebuild:cloudflare` hooks apply a guarded, idempotent patch so Next.js 16.4's real `preview-props.json` manifest is included in the Worker ([the patch details](docs/cloudflare-adapter-patch.md)), and a second one so Node can import ts-belt's ESM entry
- `open-next.config.ts` uses OpenNext's static assets incremental cache with cache interception: prerendered pages are served from static assets without rendering, which keeps CPU time low on the Workers Free plan. Pages that show CMS content render on each request, so publishing needs no rebuild ([the Cloudflare notes](docs/operations/cloudflare.md))
- Cache Components and Partial Prefetching remain disabled, because this version's cache cancellation can hang the Cloudflare runtime ([Next.js issue #94880](https://github.com/vercel/next.js/issues/94880))

## Operations

| Document | Covers |
|---|---|
| [docs/operations/deployment.md](docs/operations/deployment.md) | From this repository to a live site, verification and rollback |
| [docs/operations/cloudflare.md](docs/operations/cloudflare.md) | Zone settings, the AI crawler policy, Free plan limits and the CPU budget |
| [docs/operations/email.md](docs/operations/email.md) | Zoho Mail for the six addresses, and Resend for website notifications |
| [docs/operations/credentials.md](docs/operations/credentials.md) | Every login and secret, where it lives and how to rotate it |
| [docs/operations/logging.md](docs/operations/logging.md) | Structured logs, Workers Logs, redaction and request IDs |
| [docs/operations/seo.md](docs/operations/seo.md) | Search Console, Bing Webmaster Tools, IndexNow and AI crawler checks |

## What still needs the owner

Nothing in this repository logs in anywhere, so no Cloudflare resource, DNS record, Worker secret, mailbox or deployment exists yet, and nothing has been checked against the live domain. These steps need you:

- Confirm where `weaveward.com` was bought. Unless it was Cloudflare Registrar, turn DNSSEC off and set Cloudflare's nameservers at the registrar
- Sign in with `npx wrangler login` and to the Cloudflare dashboard, both with Google as `riandradiva18@gmail.com`, and create the scoped API token the zone script needs
- Run the bootstrap with `--apply`, the build and the first deploy from your own terminal
- Sign up for Zoho Mail on the Forever Free plan, verify the domain, create the two mailboxes and the four role addresses, and turn on DKIM
- Optionally create the Resend account and domain for website notifications, and a Turnstile widget
- Verify the site in Google Search Console and Bing Webmaster Tools, submit the sitemap and feed, and run `npm run indexnow -- --apply` after the first deploy
- Move to Workers Paid ($5 a month) if pages start failing with Error 1102

## Release evidence

The local verification from 12 October 2026 is recorded in [release validation](docs/release-validation.md): the Cloudflare build, a deployment dry run, production Node browser checks across all twelve case studies and all 111 article routes, and the full CMS workflow on a local Workers preview with D1. It predates the operations tooling and the static assets cache, so repeat the checks in [the deployment runbook](docs/operations/deployment.md), step 8, after the first deploy.
