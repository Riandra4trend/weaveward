# Weaveward company website

Next.js App Router, React, TypeScript, and Tailwind CSS. The company profile includes home, eight services (including monthly Dedicated Development Teams), industries, twelve project studies, about, contact, and legal pages. The insights library preserves 39 existing articles and adds 72 practical guides, for 111 total. A protected owner CMS supports editing, thumbnail uploads, draft preview and immediate publishing.

## Run locally

```powershell
npm ci
if (-not (Test-Path -LiteralPath .env.local)) { Copy-Item -LiteralPath .env.example -Destination .env.local }
npm run dev
```

Open <http://localhost:3000>. Stop with `Ctrl+C`. Dependencies are already present in the current workspace; `npm ci` is needed on a fresh checkout. If port 3000 is occupied, Next.js may choose another port and print it in the terminal.

For the article CMS, run `npm run cms:setup -- --generate`, then restart the development server and open <http://localhost:3000/admin>. The setup preserves existing private values and saves the generated owner password in the ignored `.data/admin-credentials.txt`; open that file locally. Do not overwrite an existing `.env.local` with the example. The current workspace is already configured. See [the CMS guide](docs/cms.md) for storage, authentication, publishing and Cloudflare setup.

For a production Node server:

```powershell
npm run build
npm start
```

The Next.js version in this repository includes its documentation in `node_modules/next/dist/docs/`. Read the relevant guide before modifying framework code, as required by `AGENTS.md`.

## Company facts and content

The project inventory and GitHub publication record are documented in [the project catalog](docs/project-catalog.md). The portfolio includes eleven local owned projects/integrations and IT Skill Meter as a credited prior team collaboration. Upstream CVAT is a dependency of the custom auto-labelling integration, not claimed as our product.

Each portfolio page uses a short project-name heading and a distinct 4:3 cover. Displayed PNG exports keep typography consistent; editable native SVG compositions remain available. Retail uses a reviewed synthetic simulator scene, Weaveward uses an actual local homepage capture, and the remaining covers are honest project-specific illustrations. Finly's synthetic receipts and Retail's other simulator scenes remain in their evidence galleries. Regenerate covers with `node scripts/generate-project-previews.mjs`, then `node --import tsx scripts/generate-content.mts`. Category illustrations can be regenerated with `node scripts/generate-editorial-art.mjs`.

- `src/content/site.ts`: company identity, address, social profiles, contact person, and office hours. Blank phone/email/address fields hide their corresponding buttons and address; no client or contact facts are fabricated.
- `content/work`: existing project descriptions. Only publish client identities, claims, and images you are authorised to use.
- `content/articles`: 111 source articles. Repository changes need a content generation/build step. Owner CMS changes are durable runtime overrides and publish immediately without rebuilding; drafts and deleted overrides hide their corresponding source articles.
- `.env.local`: local configuration. Public values beginning with `NEXT_PUBLIC_` are embedded **at build time**.

Before a public launch, set `NEXT_PUBLIC_SITE_URL` to the real HTTPS domain, and configure actual company contact details. Privacy and terms pages are drafts requiring business/legal review.

## Contact form and saved leads

`POST /api/leads` validates required fields and consent on the server, rejects a filled honeypot, limits request size, accepts only same-origin JSON submissions, and allows five saved enquiries per rolling hour per client network address. The raw IP address is not saved in the lead record; a salted hash is used for the limit. Attribution stores only the source pathname and recognised UTM keys.

With normal `next dev` or `next start`, enquiries are saved in **`.data/leads/<reference>.json`**. This is durable across restarts, private to the server, and excluded from Git. `LEADS_DATA_DIR` can point to another persistent private directory. The filesystem implementation supports a single Node server process; use D1 or another shared database when scaling to multiple processes or hosts. Do not use ephemeral serverless filesystems for production leads.

By default, the local Node development server shares one rate-limit bucket because the request API does not expose a trusted socket address. `TRUST_PROXY=true` enables `x-forwarded-for` only for deployments behind a trusted reverse proxy that replaces this header. Never trust client-supplied forwarding headers directly.

In Node production, lead capture requires both a private `LEAD_IP_SALT` and `TRUST_PROXY=true` behind that correctly configured reverse proxy. Without these the endpoint returns service unavailable instead of weakening the production rate limit. The unconfigured development server remains usable locally.

Review local enquiries in PowerShell:

```powershell
Get-ChildItem .data/leads/*.json | ForEach-Object {
  Get-Content -Raw -LiteralPath $_.FullName | ConvertFrom-Json
} | Select-Object id, name, company, email, service, createdAt
```

Restrict directory access and backups to the responsible team. For a verified deletion request, remove that enquiry's exact JSON file and handle retained backups according to the business's agreed retention policy. No public endpoint exposes lead records. An authenticated lead inbox, CSV export, scheduled retention cleanup, and automatic backups are outside this release.

### Optional email and bot protection

Set all three variables to enable Resend notification and prospect acknowledgement emails:

```dotenv
RESEND_API_KEY=your-private-api-key
LEAD_EMAIL_FROM=Weaveward <enquiries@your-verified-domain>
LEAD_NOTIFICATION_EMAIL=your-team-inbox
```

Use a verified sender domain. The API saves the enquiry before attempting email delivery. Without configuration, or if the provider fails, the enquiry remains saved and the success page says only that it has been saved. Delivery is not guaranteed and there is no retry queue; review lead storage independently.

To enable Turnstile, set both `NEXT_PUBLIC_TURNSTILE_SITE_KEY` before building and the server-side `TURNSTILE_SECRET_KEY`. With neither configured, honeypot and rate limiting still work. A partial configuration returns service unavailable. A configured secret rejects submissions without a successful `contact` action token.

## Cloudflare Workers preparation

The repository includes the installed `@opennextjs/cloudflare` adapter, `open-next.config.ts`, `wrangler.jsonc`, and D1 migrations for leads and the owner CMS. This uses Workers, not a static Pages export. No Cloudflare account or resource is created by a normal application build.

Local Workers preview:

```powershell
if (-not (Test-Path -LiteralPath .dev.vars)) { Copy-Item -LiteralPath .dev.vars.example -Destination .dev.vars }
npm run db:migrate:local
npm run build:cloudflare
npm run preview:cloudflare
```

The preview uses durable local Wrangler D1 state in `.wrangler/state`, separate from normal Node JSON storage. To use that same local D1 from `next dev`, set `USE_CLOUDFLARE_BINDINGS=1` and restart Next.js. Apply the migration first. `.dev.vars` holds local Workers secrets and is excluded from Git.

Before deploying in your own Cloudflare account:

1. Create a D1 database named `weaveward-leads`. Replace the **local-only all-zero database ID** in `wrangler.jsonc` with its real ID.
2. Apply `npm run db:migrate:remote` to that database.
3. Set a long random `LEAD_IP_SALT` as a Worker secret. Configure the owner CMS's generated `CMS_PASSWORD_HASH` and `CMS_SESSION_SECRET` as private Worker secrets. Add optional Resend and Turnstile secrets if used. Production lead capture fails closed without the D1 binding and IP salt; CMS access fails closed without its credentials and storage.
4. Set the real public domain/contact values in the build environment and rebuild with `npm run build:cloudflare`.
5. After reviewing the build, deploy with `npm run deploy:cloudflare` and configure the custom domain/HTTPS in Cloudflare.

For example, `npx wrangler secret put LEAD_IP_SALT` securely prompts for the secret. Do not place secrets in committed configuration files. To inspect D1 leads, use the Cloudflare D1 console or an authorised `wrangler d1 execute LEADS_DB --remote` query against `weaveward_leads`. Leads are stored as JSON in `payload_json`; `id`, `status`, `created_at` (milliseconds), and `ip_hash` are separate columns. Deletion must match a verified exact enquiry ID. Configure a retention process and backup strategy before accepting production data.

Project and industry content is generated at build time. Public articles, article collections, related insights, sitemap and RSS read current CMS publication state at request time. Publishing, editing and unpublishing take effect without a rebuild; no remote incremental cache is required for this workflow. Private Node CMS storage supports one server process; use the D1 backend for Workers or multiple instances.

Cache Components and Partial Prefetching remain disabled. This version's cache cancellation can hang the Cloudflare runtime; repository content uses normal build generation or explicit request-time rendering. See [Next.js issue #94880](https://github.com/vercel/next.js/issues/94880).

OpenNext is pinned to 1.20.10. The automatic `postinstall` and `prebuild:cloudflare` hooks apply a guarded, idempotent compatibility patch so Next.js 16.4's real `preview-props.json` manifest is included in the Worker. See [the patch details](docs/cloudflare-adapter-patch.md). Review and remove that temporary patch when upgrading to an adapter version containing the upstream fix.

Configuration references: [OpenNext setup](https://opennext.js.org/cloudflare/get-started), [Cloudflare bindings](https://opennext.js.org/cloudflare/bindings), [Cloudflare OpenNext guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/), and [D1 database API](https://developers.cloudflare.com/d1/worker-api/d1-database/).

Verified locally on 12 October 2026: the final Cloudflare build, deployment dry run, production Node browser checks and real local Workers/D1 CMS workflow passed. The build generated 51 pages plus request-time article routes; the compressed Worker was approximately 2.24 MiB. All twelve case routes and covers work, and all 111 source article pages passed desktop/mobile checks. See [release validation](docs/release-validation.md) for the checks, evidence and limits. Account resources, real production secrets, email delivery and a public deployment remain unconfigured.

## Verification

```powershell
npm run lint
npm run test:leads
npm run test:cms
npm run typecheck
npm run test:content
npm run build
```

With a local server running, browser and accessibility checks use installed Microsoft Edge:

```powershell
npm run test:browser
npm run test:ui
npm run test:cms-browser
```

For another local port, set `$env:BASE_URL = 'http://localhost:3001'` first. The optional `RUN_CONTACT_FIXTURE=1` UI test saves and removes one synthetic enquiry. Run that fixture only against an unconfigured local Node **development** server using the default `.data/leads` directory, with email delivery and Turnstile disabled. The normal UI check does not submit enquiries.

The content expansion and source-preservation evidence are in [the editorial audit](docs/seo-content-audit.md). At the owner’s request, the 72 guides written on 12 October 2026 carry publication dates spread between 8 January 2024 and 7 October 2026 (one per day, never earlier than the sources they cite); their `updated` date remains 12 October 2026, when they were last edited. Search indexing and rankings are not guaranteed. Browser checks cover public routes and the protected CMS's login, upload, draft privacy, persistence, preview, publish/edit/unpublish/delete, live metadata/sitemap/feed and logout. The CMS browser fixture is restricted to a local host, uses the ignored owner credential file and removes its synthetic article afterward. Automated accessibility results supplement manual visual review.

The lead tests cover consent/contact validation, origin checks, attribution sanitisation, production configuration, durable storage, concurrent rate limits, independent network buckets, and rolling-hour expiry. Security headers include a baseline CSP compatible with pre-rendered Next.js hydration, frame restrictions, content-type protection, and production HSTS. CSP intentionally permits the inline scripts required by static Next.js pages; it is not a nonce-based strict CSP. Optional analytics and an analytics cookie-consent flow are not installed in this release.
