# Portfolio, CMS and editorial release verification

Verified locally on 12 October 2026. No public website deployment or remote Cloudflare resource creation was performed.

## Build and backend

- ESLint and TypeScript passed.
- `npm run build:cloudflare` completed on Windows with Next.js 16.4.0 and OpenNext 1.20.10. It generated 51 build pages; article routes and publication collections render at request time.
- Wrangler deployment dry run passed without uploading. The Worker bundle was 9,850.94 KiB before compression and 2,298.42 KiB compressed.
- Ten CMS tests passed: authorization, origin/body checks, signed and revocable sessions, durable login limits, concurrent saves/version conflicts, source overrides/tombstones, actual SQLite execution of D1 statements, upload signatures, Markdown URL/image validation and referenced-media visibility.
- Five lead tests passed. Existing contact storage and email configuration rules remain documented in the README.
- All 111 repository article seeds pass CMS field and Markdown validation. Their normalized thumbnail choices exist in the build assets.

## Public pages and visuals

- All twelve portfolio details and the work index passed desktop and mobile presentation checks: 26 route/viewport checks, image decoding, meaningful alternative text, title clipping and document overflow. Thirteen desktop pages passed automated WCAG A/AA checks.
- Twenty representative public routes passed production Node checks at 1440px and 360px, including navigation, work filters, article search, service selection, metadata and missing-page handling. Nine representative pages passed automated accessibility checks.
- Every one of the 111 article routes passed at both viewport widths: 222 checks for HTTP 200, exactly one matching H1, no document overflow, decoded cover/alternative text and no browser errors. Twenty accessibility checks cover all ten article categories.
- Portfolio and article screenshots were manually reviewed. Work illustrations are labelled honestly; Retail's scene is synthetic and Weaveward's cover is an actual local capture. Eleven case bodies remain preserved. The Weaveward case body was intentionally refreshed to describe eight services, 111 articles and the implemented CMS.
- Source and rendered content audits found 514 valid internal links, no unresolved article references and no invalid service or case metadata. The [editorial audit](seo-content-audit.md) records article quality and the unchanged hashes of the original 39 files.

## Real CMS workflows

The full browser workflow passed on both a production Node server with isolated private test storage and an actual local Cloudflare Workers preview backed by D1:

1. Anonymous access is rejected; owner sign-in and responsive login/library/editor layouts work.
2. A real PNG upload, sanitized preview and durable draft save work. Draft pages and images remain unavailable anonymously.
3. Publication immediately creates a new working article URL, category/tag path, public thumbnail, search metadata, BlogPosting JSON-LD, sitemap entry and RSS item without rebuilding.
4. Saving published edits immediately changes the public page. Returning to draft removes public article and image access; deletion removes the article from the editor; logout revokes the session.
5. Editor inputs and navigation are protected while saves run. Eight isolated browser checks additionally verified Back/Forward, dirty-edit cancellation, delayed article selection and saving only the selected record.

Workers checks also returned 200 for all twelve case routes, twelve PNG and twelve SVG covers, nineteen public routes and the 111-item RSS feed. Six unknown/deleted/private fixture routes returned 404. Actual D1 article and image records were verified, then exact synthetic fixtures were removed and zero remaining records confirmed. No email was sent. The local Workers helper was stopped.

Private credentials, sessions, uploads, runtime databases and screenshots are excluded from Git. Local evidence is under `.artifacts/work-redesign`, `.artifacts/article-layout`, `.artifacts/cms-node`, `.artifacts/cms-workers` and `.artifacts/cms-selection-qa`. Automated checks supplement manual review; they do not establish universal accessibility conformance or guarantee search rankings.
