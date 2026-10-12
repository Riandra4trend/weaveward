## Type

<!-- one: new feat | refactor | fix | chore -->

- [ ] New feature / Refactor / Bug fix / Chore

## Summary

<!-- One short paragraph: what this PR does and why. Keep it concise; this is what appears in reports. -->

## Changelog

<!-- Human-readable, one verb-leading bullet per line. No implementation detail. For reporting. -->

- Added ...
- Refactored ...
- Fixed ...

## Migration / Env

<!-- D1 migrations, Worker secrets, env vars, Cloudflare or DNS changes. Write "None" if not applicable. -->

- [ ] D1 migration (additive, forward only)
- [ ] New or renamed env vars or Worker secrets (document in `.env.example` and `docs/operations/credentials.md`)
- [ ] Cloudflare, DNS or email configuration change
- [ ] None

Notes: ...

## Breaking Changes / Feature Impact

<!-- Behavior that changes for visitors, the owner CMS or search engines (URLs, redirects, robots rules). Write "None" if not applicable. -->

- None

## Version

<!-- Every PR bumps the package.json version: patch for fix/chore/docs, minor for feature/refactor, major for breaking. It is what /health serves. -->

- [ ] `package.json` version bumped: `0.0.0` -> `0.0.0`

## Verification

- [ ] `make typecheck` passes
- [ ] `make check` passes
- [ ] `make test` passes
- [ ] `make build` passes
- [ ] Browser smoke checks pass against a local server (`make test-browser`)

## Follow-up

<!-- Anything intentionally out of scope. Write "None" if not applicable. -->
