# Weaveward company website

Next.js App Router, React, TypeScript, and Tailwind CSS. The company profile includes home, eight services (including monthly Dedicated Development Teams), industries, twelve project studies, about, contact, and legal pages. The existing Markdown article collection is reused; this release does not generate additional articles or provide an authenticated admin CMS.

## Run locally

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Open <http://localhost:3000>. Stop with `Ctrl+C`. Dependencies are already present in the current workspace; `npm ci` is needed on a fresh checkout. If port 3000 is occupied, Next.js may choose another port and print it in the terminal.

For a production Node server:

```powershell
npm run build
npm start
```

The Next.js version in this repository includes its documentation in `node_modules/next/dist/docs/`. Read the relevant guide before modifying framework code, as required by `AGENTS.md`.

## Company facts and content

The project inventory and GitHub publication record are documented in [the project catalog](docs/project-catalog.md). The portfolio includes eleven local owned projects/integrations and IT Skill Meter as a credited prior team collaboration. Upstream CVAT is a dependency of the custom auto-labelling integration, not claimed as our product.

Portfolio covers are reproducible native SVG interface illustrations, labelled as synthetic demo data rather than screenshots. Finly's synthetic receipts and Retail's simulator scenes remain in their evidence galleries. To regenerate the covers after design changes, run `node scripts/generate-project-previews.mjs`, then `node --import tsx scripts/generate-content.mts`.

- `src/content/site.ts`: company identity, address, social profiles, contact person, and office hours. Blank phone/email/address fields hide their corresponding buttons and address; no client or contact facts are fabricated.
- `content/work`: existing project descriptions. Only publish client identities, claims, and images you are authorised to use.
- `content/articles`: existing Markdown articles. Publishing changes currently means changing repository files and rebuilding.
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

The repository includes the installed `@opennextjs/cloudflare` adapter, `open-next.config.ts`, `wrangler.jsonc`, and a lead-storage D1 migration. This uses Workers, not a static Pages export. No Cloudflare account or resource is created by a normal application build.

Local Workers preview:

```powershell
Copy-Item .dev.vars.example .dev.vars
npm run db:migrate:local
npm run build:cloudflare
npm run preview:cloudflare
```

The preview uses durable local Wrangler D1 state in `.wrangler/state`, separate from normal Node JSON storage. To use that same local D1 from `next dev`, set `USE_CLOUDFLARE_BINDINGS=1` and restart Next.js. Apply the migration first. `.dev.vars` holds local Workers secrets and is excluded from Git.

Before deploying in your own Cloudflare account:

1. Create a D1 database named `weaveward-leads`. Replace the **local-only all-zero database ID** in `wrangler.jsonc` with its real ID.
2. Apply `npm run db:migrate:remote` to that database.
3. Set a long random `LEAD_IP_SALT` as a Worker secret. Add optional Resend and Turnstile secrets if used. Production lead capture fails closed without the D1 binding and IP salt.
4. Set the real public domain/contact values in the build environment and rebuild with `npm run build:cloudflare`.
5. After reviewing the build, deploy with `npm run deploy:cloudflare` and configure the custom domain/HTTPS in Cloudflare.

For example, `npx wrangler secret put LEAD_IP_SALT` securely prompts for the secret. Do not place secrets in committed configuration files. To inspect D1 leads, use the Cloudflare D1 console or an authorised `wrangler d1 execute LEADS_DB --remote` query against `weaveward_leads`. Leads are stored as JSON in `payload_json`; `id`, `status`, `created_at` (milliseconds), and `ip_hash` are separate columns. Deletion must match a verified exact enquiry ID. Configure a retention process and backup strategy before accepting production data.

Company and Markdown pages are regenerated on builds. This release has no runtime article publishing or remote incremental cache. Add an R2/tag-cache strategy if a live CMS or ISR is introduced.

Cache Components and Partial Prefetching remain disabled. This version's cache cancellation can hang the Cloudflare runtime; repository content instead uses normal static generation. See [Next.js issue #94880](https://github.com/vercel/next.js/issues/94880).

OpenNext is pinned to 1.20.10. The automatic `postinstall` and `prebuild:cloudflare` hooks apply a guarded, idempotent compatibility patch so Next.js 16.4's real `preview-props.json` manifest is included in the Worker. See [the patch details](docs/cloudflare-adapter-patch.md). Review and remove that temporary patch when upgrading to an adapter version containing the upstream fix.

Configuration references: [OpenNext setup](https://opennext.js.org/cloudflare/get-started), [Cloudflare bindings](https://opennext.js.org/cloudflare/bindings), [Cloudflare OpenNext guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/), and [D1 database API](https://developers.cloudflare.com/d1/worker-api/d1-database/).

Verified locally on 12 October 2026: `npm run build:cloudflare` completed on Windows with 261 generated pages, and `npx wrangler deploy --dry-run --outdir .artifacts/cf-final-dry-run` passed without uploading. The compressed Worker bundle was approximately 1.78 MiB (1820.92 KiB). Actual local Workers requests returned 200 for sixteen pages, including all twelve cases and the dedicated-team service, and all twenty-four SVG/PNG previews. Unknown detail routes returned 404. The dedicated-team CTA selected the correct contact service. An invalid enquiry returned 400; a valid synthetic enquiry returned 201 and was confirmed in local D1, then deleted. The local D1 migration and concurrent five-per-hour admission were also exercised. Account resources, real secrets, email delivery, and a public deployment remain unconfigured.

## Verification

```powershell
npm run lint
npm run test:leads
npm run typecheck
npm run test:content
npm run build
```

With a local server running, browser and accessibility checks use installed Microsoft Edge:

```powershell
npm run test:browser
npm run test:ui
```

For another local port, set `$env:BASE_URL = 'http://localhost:3001'` first. The optional `RUN_CONTACT_FIXTURE=1` UI test saves and removes one synthetic enquiry. Run that fixture only against an unconfigured local Node **development** server using the default `.data/leads` directory, with email delivery and Turnstile disabled. The normal UI check does not submit enquiries.

The current production build passed lint, TypeScript, five lead tests, and the content audit (twelve studies, thirty-nine existing articles, 286 valid internal links). Browser checks passed twenty routes at 1440px and 360px, navigation, filters, search, service prefill, sharing metadata and missing-page handling. Nine representative pages passed automated WCAG A/AA checks; automated results do not replace a full manual accessibility review.

The lead tests cover consent/contact validation, origin checks, attribution sanitisation, production configuration, durable storage, concurrent rate limits, independent network buckets, and rolling-hour expiry. Security headers include a baseline CSP compatible with pre-rendered Next.js hydration, frame restrictions, content-type protection, and production HSTS. CSP intentionally permits the inline scripts required by static Next.js pages; it is not a nonce-based strict CSP. Optional analytics and an analytics cookie-consent flow are not installed in this release.
