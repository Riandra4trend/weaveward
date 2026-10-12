# Next.js 16.4 manifest compatibility

OpenNext Cloudflare 1.20.10 omits `preview-props.json` from its build-time manifest glob. Next.js 16.4 loads that file when its server starts, causing Worker requests to fail with `Unexpected loadManifest(...preview-props.json) call!` even when the build succeeds.

`scripts/patch-opennext.mjs` applies the exact glob addition proposed in [upstream PR #1356](https://github.com/opennextjs/opennextjs-cloudflare/pull/1356/files). It makes OpenNext inline the real build manifest and its draft-mode keys. It creates no replacement manifest and leaves Next.js unchanged.

Run it before OpenNext packaging:

```powershell
node scripts/patch-opennext.mjs
```

The script is idempotent. It validates the installed package, Next.js 16.4.x, OpenNext 1.20.10, and the exact source statement before making its one-line change. An already-corrected source is left untouched. `--check` verifies the fix without writing. This repository script must run again after a fresh dependency installation; the `postinstall` and `prebuild:cloudflare` hooks provide that step.

## Interaction with the cache configuration

`open-next.config.ts` uses OpenNext's static assets incremental cache (`@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache`) with `enableCacheInterception`. The patch changes how manifests are inlined into the server bundle, while the cache setting decides where prerendered pages are read from, so the two are independent: the patch runs at the same point in the build and needs no change. `opennextjs-cloudflare deploy` and `preview` copy the prerendered cache into `.open-next/assets/cdn-cgi/_next_cache` before Wrangler runs, and only the Worker can read that folder.

## Removing the patch

When an official adapter release includes the fix, review its source and remove this temporary patch and its hooks. A successful build or upload dry run alone does not verify runtime compatibility: exercise actual Workers HTTP responses for company pages, article and work details, and the lead endpoint before deploying, for example with `npm run preview:cloudflare` and the checks in [the deployment runbook](operations/deployment.md).
