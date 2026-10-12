# Deployment

This runbook takes the repository from its current state to a live `https://weaveward.com`, then explains how to check it and how to roll it back. Commands are for PowerShell on Windows. Use `curl.exe`, not `curl`, because Windows PowerShell 5.1 aliases `curl` to `Invoke-WebRequest`.

## Where things stand

- The repository is ready to deploy: the OpenNext build, `wrangler.jsonc` with the apex custom domain, the D1 migrations, and the two scripts in `scripts/cloudflare/`
- Nothing has been created in Cloudflare from this repository. The D1 ID in `wrangler.jsonc` is all zeros, no Worker secret is set and no deploy has run
- `weaveward.com` was registered on 12 October 2026 through Cloudflare Registrar (confirmed through public RDAP and DNS on that day). Its nameservers are already `alexis.ns.cloudflare.com` and `surina.ns.cloudflare.com`, DNSSEC is off, and the zone has no DNS records yet, so step 1 is only a check
- The apex `weaveward.com` is the canonical host. `www.weaveward.com` answers only with a redirect to it

## What you need

- Node.js 24 and `npm ci` run once in the repository
- A Cloudflare account you open with Sign in with Google as `riandradiva18@gmail.com` at `dash.cloudflare.com`
- About an hour. No registrar or nameserver change is needed, because the domain was bought through Cloudflare Registrar

## Step 1. Put weaveward.com on Cloudflare

### This domain: bought through Cloudflare Registrar

The zone already exists, already uses Cloudflare's nameservers and is active. Open `weaveward.com` in the dashboard to confirm it is listed under the account you sign in to with Google, then check Security > Settings > Bot traffic: the AI bot policies for Search, Agent and Training should all be Allow (the zone-setup script in step 7 enforces this). Optionally turn DNSSEC on under DNS > Settings; for a Cloudflare Registrar domain this is one click with no DS record to copy. Then go to step 2.

### For reference only: a domain bought anywhere else

1. At the registrar, turn DNSSEC off if it is on (look for DNSSEC or DS records) and wait until the registrar shows it as removed. Switching nameservers while the old DS record is still published makes the domain unreachable for resolvers that validate DNSSEC
2. In the Cloudflare dashboard choose to add (onboard) a domain, enter `weaveward.com` and pick the Free plan. When asked whether the site is monetized with ads, choose the option for a site that does not monetize using ads, so Search, Agent and Training crawlers all start as Allow ([cloudflare.md](cloudflare.md) explains why)
3. Review the DNS records Cloudflare imported. Delete parking or forwarding records the registrar created for `weaveward.com` and `www` (A, AAAA or CNAME records pointing at a parking page, and URL forwarding records). Add nothing for email yet: [email.md](email.md) does that
4. Copy the two nameservers Cloudflare assigns (both end in `ns.cloudflare.com`) and replace the registrar's nameservers with them
5. Wait until the zone shows Active. Cloudflare emails when it activates, usually within an hour and at most within 24 hours. The dashboard's nameserver re-check can be run again after an hour
6. Optional, once active: turn DNSSEC on in Cloudflare under DNS > Settings and add the DS record it shows at the registrar

For a domain bought elsewhere, steps 2 to 4 can run while you wait, and steps 5 and 7 need the zone active.

## Step 2. Sign Wrangler in

```powershell
npx wrangler login
npx wrangler whoami
```

`wrangler login` opens the Cloudflare consent page in your browser. Choose Sign in with Google, use `riandradiva18@gmail.com`, and allow access. `whoami` then prints your email and the account name and ID; keep the account ID for step 6. On a machine without a browser, `npx wrangler login --device` prints a code to approve from another device.

This login is enough to deploy the Worker, manage D1, set secrets and attach the custom domain. It cannot create the zone or change DNS records, zone settings, bot settings or redirect rules; step 6 covers those. Do not set `CLOUDFLARE_API_TOKEN` in this window, because Wrangler prefers that token over the login.

## Step 3. Create the database, run the migrations, upload the secrets

The CMS secrets come from `.env.local`. If it has no `CMS_PASSWORD_HASH` and `CMS_SESSION_SECRET` yet, create them first with `npm run cms:setup -- --generate` (the password is written to the ignored `.data/admin-credentials.txt`), or `npm run cms:setup` to type your own. Add the Resend and Turnstile values to `.env.local` now if you want them ([email.md](email.md) covers Resend).

```powershell
npm run cloudflare:bootstrap
npm run cloudflare:bootstrap -- --apply
```

The first command is a dry run: it checks the login, reads the current state and prints the plan. With `--apply` it:

- Creates the D1 database `weaveward-leads` with the `apac` location hint if it does not exist, and writes its ID over the all-zero placeholder in `wrangler.jsonc`. Commit that change; the ID is not a secret
- Applies `migrations/` to the remote database (`wrangler d1 migrations apply LEADS_DB --remote`)
- Uploads the Worker secrets with `wrangler secret put`, passing each value on standard input: `CMS_PASSWORD_HASH` and `CMS_SESSION_SECRET` from `.env.local`, a new random 48-byte `LEAD_IP_SALT`, and `RESEND_API_KEY`, `LEAD_EMAIL_FROM`, `LEAD_NOTIFICATION_EMAIL` and `TURNSTILE_SECRET_KEY` when they are complete
- Prints names only, never values. Secrets that already exist are kept unless you add `--overwrite-secrets`

If the Worker does not exist yet, the first secret upload makes Wrangler create an empty placeholder Worker named `weaveward` to hold the secrets; the deploy in step 5 replaces it. The script exits with code 1 when anything fails and is safe to run again. If the login can use more than one account, it stops and asks you to set `$env:CLOUDFLARE_ACCOUNT_ID` first.

## Step 4. Build

```powershell
$env:NEXT_PUBLIC_SITE_URL = 'https://weaveward.com'
npm run build:cloudflare
```

`NEXT_PUBLIC_*` values are compiled into the build. The code falls back to `https://weaveward.com`, but a value in `.env.local` (such as `http://localhost:3000`) beats that fallback, and a value set in the shell beats `.env.local`. Setting it in the shell guarantees canonical links, the sitemap, `robots.txt`, `llms.txt` and the JSON-LD all name the real domain. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `NEXT_PUBLIC_WHATSAPP_NUMBER` and the search verification tokens the same way when you use them.

The build re-applies the OpenNext and ts-belt compatibility patches, regenerates the content, runs `next build` and bundles the Worker into `.open-next`. Prerendered pages are copied into the static assets so the Worker serves them without rendering ([cloudflare.md](cloudflare.md), CPU budget). To try the result locally first, run `npm run preview:cloudflare`, which uses `.dev.vars` and the local D1 database.

## Step 5. Deploy from an interactive terminal

```powershell
npm run deploy:cloudflare
```

Run this yourself in a normal PowerShell window, never from CI, a script or an AI agent session. With a custom domain in `routes`, Wrangler 4.149 asks before it replaces a conflicting DNS record or a custom domain held by another Worker when it runs in a terminal, but replaces them without asking when its output is not a terminal.

The first deploy uploads the Worker and its static assets, attaches `weaveward.com` as a Workers custom domain (Cloudflare creates the DNS record and an edge certificate), and leaves the `workers.dev` address off because `workers_dev` is `false`. If Wrangler asks to replace an existing record for `weaveward.com`, answer yes only when it is a parking record from step 1. Afterwards, Workers & Pages > weaveward > Settings > Domains & Routes lists `weaveward.com`. The certificate can take a few minutes; the site answers once it is issued.

## Step 6. Create the API token for the zone settings

Wrangler's login cannot change DNS records, zone settings, bot settings or redirect rules, so `scripts/cloudflare/zone-setup.mts` uses a scoped API token. In the dashboard open My Profile > API Tokens > Create Token > Create Custom Token, name it `weaveward zone setup` and add:

| Type | Permission | Access | Used for |
|---|---|---|---|
| Zone | Zone | Read, or Edit if you pass `--create-zone` | Finding the zone (or adding it) |
| Zone | Zone Settings | Edit | SSL/TLS mode, HTTPS, TLS versions, HTTP/3, Early Hints |
| Zone | DNS | Edit | The `www` placeholder and the Zoho records |
| Zone | Bot Management | Edit | AI crawler policy, AI Labyrinth, Bot Fight Mode |
| Zone | Single Redirect | Edit | The `www` to apex redirect rule |
| Zone | Zone WAF | Read | Optional: reporting an "AI Crawl Control" block rule |

Set Zone Resources to Include > All zones from an account > your account, so the token also covers a zone created later. Give the token an end date a few days away and delete it when the setup is done.

Open a second PowerShell window for this token and use it only for the zone script, because Wrangler would also pick up `CLOUDFLARE_API_TOKEN` and this token cannot deploy:

```powershell
$env:CLOUDFLARE_ACCOUNT_ID = '<account ID from npx wrangler whoami>'
$env:CLOUDFLARE_API_TOKEN = [System.Net.NetworkCredential]::new('', (Read-Host 'Cloudflare API token' -AsSecureString)).Password
```

`Read-Host -AsSecureString` keeps the token off the screen and out of the PowerShell history. Close the window when you finish.

## Step 7. Plan, then apply the zone settings

```powershell
npm run cloudflare:zone
npm run cloudflare:zone -- --apply
```

With `make`, the same commands are `make cf-zone` and `make cf-zone ARGS=--apply`. The first run only plans. The script:

- Checks that the zone is active, and stops after printing the two nameservers and the status when it is not. `--create-zone --apply` adds the zone when it is missing
- Switches Automatic SSL/TLS to custom, then sets Full (strict), Always Use HTTPS on, minimum TLS 1.2, Automatic HTTPS Rewrites on, TLS 1.3 on, HTTP/3 on and Early Hints on, one setting per request
- Allows AI crawlers: Search, Agent and Training on Allow, AI Labyrinth, managed robots.txt, Bot Preference Sync and Bot Fight Mode off, sending only the fields the zone reports. It reads the values back and reports an "AI Crawl Control" WAF rule if one exists
- Adds a proxied `AAAA` record `www` to `100::` and a redirect rule that sends `www.weaveward.com` to `https://weaveward.com` with a 301, keeping the path and query string
- Warns when Cloudflare Email Routing holds the apex MX records, and with the `--zoho-*` options writes the Zoho Mail records described in [email.md](email.md)

Every write reads the current value first and only changes what differs, so the script is safe to re-run. A failure prints the Cloudflare error code and message, and the exit code is 1.

## Step 8. Verify

```powershell
curl.exe -sI https://weaveward.com/
curl.exe -sI http://weaveward.com/
curl.exe -sI "https://www.weaveward.com/blog?utm_source=test"
curl.exe -s https://weaveward.com/robots.txt
curl.exe -s https://weaveward.com/llms.txt
curl.exe -s https://weaveward.com/sitemap.xml | Select-String -SimpleMatch 'localhost'
curl.exe -s https://weaveward.com/health
curl.exe -sI https://weaveward.com/services/web-apps.md
curl.exe -s https://weaveward.com/.well-known/security.txt
```

| Check | Expected |
|---|---|
| `/` | `200`, with `strict-transport-security` and `content-security-policy` headers |
| `http://weaveward.com/` | `301` to `https://weaveward.com/` |
| `www` with a path and query | `301` to `https://weaveward.com/blog?utm_source=test` |
| `/robots.txt` | `200` with the app's own rules and a `Sitemap: https://weaveward.com/sitemap.xml` line, and no `# BEGIN Cloudflare Managed content` block |
| `/llms.txt` | `200`, starting with `# Weaveward` |
| `/sitemap.xml` | The `Select-String` prints nothing, so no URL points at localhost |
| `/health` | `{"status":"ok","version":"..."}` with the version from `package.json` |
| A Markdown twin (any page path plus `.md`) | `200` with `content-type: text/markdown` |
| `/.well-known/security.txt` | `200` with the support contact |

Then confirm that AI crawlers are not blocked. A request from your own machine with a crawler's user agent is not the real crawler, but AI Crawl Control on the Free plan matches by user agent, so a `403` here means a block rule is active:

```powershell
$agents = @{
  GPTBot = 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2; +https://openai.com/gptbot)'
  ClaudeBot = 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)'
  PerplexityBot = 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)'
}
foreach ($name in $agents.Keys) {
  $code = curl.exe -s -o NUL -w '%{http_code}' -A $agents[$name] https://weaveward.com/
  "$name $code"
}
```

All three should print `200`. Finish with the browser checks against production (`$env:BASE_URL = 'https://weaveward.com'; npm run test:browser`), a test enquiry through the contact form, a CMS sign-in at `/admin`, and the search and AI checks in [seo.md](seo.md).

## Rollback

```powershell
npx wrangler deployments list
npx wrangler rollback <version-id> --message "Roll back to the previous release"
curl.exe -s https://weaveward.com/health
```

A rollback moves all traffic to an earlier Worker version within seconds. Without a version ID, Wrangler offers the latest stable version before the current one. It asks for confirmation when secrets changed since that version. A rollback does not touch D1: migrations are forward-only, so a release that changed the schema needs a fix forward, and lost data comes back through D1 Time Travel (`npx wrangler d1 time-travel restore weaveward-leads --timestamp=<RFC 3339 time>`, kept for 7 days on the Free plan). `/health` reports the version that is actually live.

## Releasing later

1. Bump `version` in `package.json` with the change (AGENTS.md)
2. `npm run build:cloudflare` with `NEXT_PUBLIC_SITE_URL` set as in step 4
3. `npm run deploy:cloudflare` from an interactive terminal
4. `curl.exe -s https://weaveward.com/health` shows the new version
5. `npm run indexnow` to check the planned submission, then `npm run indexnow -- --apply` to tell Bing and the other IndexNow engines about changed URLs ([seo.md](seo.md))

Run the bootstrap again only when a secret changes (with `--overwrite-secrets`) or a new migration lands in `migrations/` (the bootstrap applies it, as does `npm run db:migrate:remote`). Run the zone script again after changing anything it manages, or to check that nobody changed those settings in the dashboard.

## Workers Builds

The Worker is also connected to GitHub through Workers Builds (Workers & Pages > weaveward > Settings > Build). Its settings must match this OpenNext project:

| Setting | Value |
|---|---|
| Build command | `npm run build:cloudflare` |
| Non-production branch deploy command | `npx wrangler preview` |

`npm run build` runs only `next build`. It never creates `.open-next/worker.js`, so any Wrangler deploy command that follows stops with "The entry-point file at .open-next/worker.js was not found".

`wrangler preview` does not inherit the production bindings. It refuses to run without the `previews` block in `wrangler.jsonc`, which gives branch Previews:

- The separate D1 database `weaveward-leads-preview` (APAC), so a branch never reads or writes production leads or CMS records
- `LOG_LEVEL` set to `debug`
- No `WORKER_SELF_REFERENCE` service binding, because it would call the production Worker
- No Worker secrets, so lead capture and CMS sign-in fail closed in a Preview

A Preview has no URL until the owner chooses one: `"preview_urls": true` for a workers.dev address, or `"previews_enabled": true` on the custom domain route (applied by the next production deploy).

A new migration must also reach the preview database. `wrangler d1 migrations apply` only reads the top-level `d1_databases`, so give it a temporary config that lists the preview database at the top level:

```powershell
@'
{ "name": "weaveward-preview-migrations", "d1_databases": [{ "binding": "LEADS_DB", "database_name": "weaveward-leads-preview", "database_id": "c09ed54a-9c44-49bb-9c34-cdfa8c748ef3", "migrations_dir": "../migrations" }] }
'@ | Set-Content -Encoding ascii .wrangler\preview-db.jsonc
npx wrangler d1 migrations apply LEADS_DB --remote --config .wrangler\preview-db.jsonc
```
