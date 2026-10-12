# Owner article CMS

The CMS at `/admin` edits articles, previews sanitized Markdown, uploads images, and saves drafts or publishes immediately. It uses one owner password. It does not send emails, expose an admin flag in browser storage, or use a third-party CMS.

## Local setup

Run this from the repository root, then restart `npm run dev`:

```powershell
node scripts/setup-cms.mjs --generate
npm run dev
```

The helper writes missing private variables in the ignored `.env.local` and saves the generated owner password in the ignored `.data/admin-credentials.txt`. It prints paths and setup status, never passwords or secret values. Open the credential file locally and sign in at `http://localhost:3000/admin`. Existing nonempty environment values are preserved. For a chosen password, run the helper without arguments in a terminal; input is hidden. Automation may supply one password through `--stdin`. Passwords must be 16–256 characters. Keep the generated password in a password manager and protect the private files with your operating-system account permissions.

Private settings:

- `CMS_PASSWORD_HASH`: `pbkdf2-sha256$100000$<base64url salt>$<base64url digest>`; generated with a random 16-byte salt and SHA-256.
- `CMS_SESSION_SECRET`: a separate random secret, at least 32 characters.
- `CMS_DATA_DIR`: optional absolute local storage directory; defaults to `.data/cms`.
- `TRUST_PROXY=true`: only when a trusted Node reverse proxy replaces `x-forwarded-for`. Otherwise local sign-ins share a conservative rate-limit bucket. Cloudflare uses `cf-connecting-ip`.

Next expands dollar signs in `.env` values, so the setup helper escapes each dollar sign with a backslash. Cloudflare secret values require the actual hash without those `.env` escape backslashes. The helper also supplies a missing private `LEAD_IP_SALT` for the contact form.

## Storage and publication

Node stores articles, deletion records, active sessions and hashed login attempts in `.data/cms/state.json`; images are files in `.data/cms/media`. Writes are serialized and replace the JSON file atomically. This local backend supports **one Node process**. Use D1 for multiple instances. Back up the entire private CMS directory; do not copy it into `public`, source archives or deployment assets.

Cloudflare reuses the configured `LEADS_DB` D1 binding. Apply the CMS migration before using the owner CMS:

```powershell
npx wrangler d1 migrations apply LEADS_DB --local
# For the real database, after reviewing deployment configuration:
npx wrangler d1 migrations apply LEADS_DB --remote
```

Set `CMS_PASSWORD_HASH` and `CMS_SESSION_SECRET` as private Worker secrets with `wrangler secret put`; never put them under public variables or commit them to `wrangler.jsonc`. A Workers runtime without D1 fails closed and never saves CMS records to an ephemeral filesystem. D1 stores article JSON, sessions, login attempts and image BLOBs in the migration's `cms_*` tables. Back up the private database before publishing or migrating production data.

New articles start as drafts unless explicitly published. The first publication date is assigned by the server using the actual current date; optional `topicYear` describes the subject and cannot rewrite publication history. A published article's slug stays fixed, including after returning it to draft. To use a new URL, create a separate article. Existing repository articles appear as editor seeds with IDs `seed:<slug>` and version zero. Saving a seed creates a durable override without changing its source Markdown. A draft override hides that source article publicly. Deleting records a tombstone that hides the source; it does not silently restore the seed. There is currently no trash/restore interface.

Saving or deleting requires the current version number. A stale tab receives HTTP 409 and must reload before trying again. Slugs are lowercase, hyphen-separated and unique; a new article cannot take an existing repository article's slug. Every response from the protected API is private, uncached and marked `noindex`.

## Images and Markdown

Uploads accept PNG, JPEG or WebP only, check the format's bytes, and use server-generated image IDs. SVG and HTML uploads are rejected. Limits are **5 MB on Node** and **1.9 MB with D1**, below D1's 2,000,000-byte row/BLOB limit. Thumbnail choices must be known site images or an existing CMS upload. Describe thumbnail images for accessibility.

An uploaded image is visible to its authenticated owner for draft preview. Anonymous image requests succeed only while a published CMS article uses that exact image URL in its thumbnail or an actual Markdown image/link, including resolved references. Unused reference definitions and fenced code examples do not make an upload public. Unpublished and unreferenced uploads return 404. The image route sends its verified MIME type and `nosniff`. Owner previews have private no-store/noindex headers; published anonymous images permit indexing but remain uncached so unpublishing takes effect on the next request. Uploads are retained privately when an article is unpublished or deleted; there is no automatic media pruning yet.

Markdown preview and public rendering use the repository's sanitizer. Actual Markdown URLs with unsafe schemes and raw active HTML are rejected on save. Images must use local rooted paths such as `/brand/social.png` or an uploaded `/api/cms-media/` URL; external images are rejected in both inline and reference syntax so they work with the site's image security policy. Ordinary HTTPS hyperlinks, including reference links, remain allowed. Fenced code examples remain usable. Raw HTML is not rendered. Write links as local paths, HTTPS, mailto or telephone URLs; use the uploader for owned images.

## Authentication and checks

Sessions expire after eight hours and are HMAC-signed, with a durable server-side session ID. The cookie is `HttpOnly`, `SameSite=Strict`, and `Secure` in production. Logout deletes the server session, so a copied old cookie cannot log back in. Password verification uses WebCrypto PBKDF2 with 100,000 iterations for Workers compatibility; use the generated long random password. This is a single-owner CMS without MFA or account recovery. To rotate ownership credentials, replace the private password hash and session secret using the helper in a separate safe environment, update the real runtime secrets, restart the server, and discard the old local credential file. Changing the session secret invalidates existing cookies.

Writes require a same-origin request and an authenticated session. Login attempts are durably limited to five per hashed client address and thirty total in fifteen minutes; reservations are atomic and occur before password derivation. No raw IP, password, session token or article content is logged by the backend. A production Node deployment should use HTTPS and a trusted proxy; local previews may use loopback HTTP.

Run focused backend checks:

```powershell
node --conditions=react-server --import tsx --test src/lib/cms.test.ts
```

The tests use temporary storage and cover unauthorized access, cookie tampering/expiry/logout, wrong-origin requests, bounded bodies, private draft media, publication, durable limits, seed edits and competing saves. Node 24's built-in SQLite also verifies the actual D1 SQL statements, row conflicts and BLOB handling without network access. Tests remove their synthetic records. A real Workers deployment additionally needs local preview checks after migration, secrets and the OpenNext build are configured.
