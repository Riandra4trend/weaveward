# Next.js 16.4 manifest compatibility

OpenNext Cloudflare 1.20.10 omits `preview-props.json` from its build-time manifest glob. Next.js 16.4 loads that file when its server starts, causing Worker requests to fail with `Unexpected loadManifest(...preview-props.json) call!` even when the build succeeds.

`scripts/patch-opennext.mjs` applies the exact glob addition proposed in [upstream PR #1356](https://github.com/opennextjs/opennextjs-cloudflare/pull/1356/files). It makes OpenNext inline the real build manifest and its draft-mode keys. It creates no replacement manifest and leaves Next.js unchanged.

Run it before OpenNext packaging:

```powershell
node scripts/patch-opennext.mjs
```

The script is idempotent. It validates the installed package, Next.js 16.4.x, OpenNext 1.20.10, and the exact source statement before making its one-line change. An already-corrected source is left untouched. `--check` verifies the fix without writing. This repository script must run again after a fresh dependency installation; the Cloudflare build hook provides that step.

When an official adapter release includes the fix, review its source and remove this temporary patch and build hook. A successful build or upload dry run alone does not verify runtime compatibility: exercise actual Workers HTTP responses for company pages, article/work details, and the lead endpoint before deploying.
