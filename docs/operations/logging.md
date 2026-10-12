# Logging

## Where logs go

The Worker writes one line per event to the console and nothing else. It never opens a connection to a log service, and that is deliberate: delivery is the platform's job. Cloudflare Workers Logs collects console output from every invocation, keeps reading while the Worker is busy and does not lose the last lines of a failing request. An application that posts its own logs tends to drop exactly the lines written during the incident you are investigating.

Workers Logs is switched on in `wrangler.jsonc`:

| Setting | Value | Effect |
|---|---|---|
| `observability.enabled` | `true` | Console output and invocation records are stored and searchable |
| `observability.head_sampling_rate` | `1` | Every request is kept. Lower it (for example to `0.1`) only if traffic outgrows the daily cap |
| `observability.logs.invocation_logs` | `true` | One record per request with its URL, status, outcome and CPU time, next to the app's own lines |

On the Free plan Workers Logs keeps 200,000 events a day for 3 days; Workers Paid includes 20 million events a month kept for 7 days. Cloudflare moves Workers Logs to its Observability pricing on 1 December 2026.

## Reading logs

- Dashboard: Workers & Pages > weaveward > Observability, to search, filter and group logs and to build queries such as the P99 of `$workers.cpuTimeMs` by path ([cloudflare.md](cloudflare.md), CPU budget)
- Live from a terminal: `npx wrangler tail weaveward --format pretty`, optionally with `--status error` or `--search lead.storage_failed`. It uses the Wrangler login
- Locally: `npm run dev` prints readable lines; `npm run preview:cloudflare` prints the same JSON lines as production, because OpenNext builds always run with `NODE_ENV=production`

## Format

Application code logs through `logger` from `src/lib/logger` (`logger.error`, `logger.warn`, `logger.info`, `logger.debug`), never through `console` directly. In production every entry is one JSON object on one line:

```json
{"route":"/api/leads","requestId":"8c3f2a1b9d4e5f60-SIN","time":"2026-10-12T09:30:00.000Z","level":"error","event":"lead.storage_failed","service":"weaveward","version":"0.2.0"}
```

| Field | Meaning |
|---|---|
| `time` | ISO 8601 timestamp in UTC |
| `level` | `error`, `warn`, `info` or `debug` |
| `event` | What happened, from a log event constant (below) |
| `service` | Always `weaveward` |
| `version` | The `package.json` version, the same value `/health` reports |
| Anything else | The fields passed with the event, after redaction |

Outside production the same entry prints as `<time> <LEVEL> <event> {fields}` for reading in a terminal.

Workers Logs turns the keys of objects passed to the console into searchable fields. On Cloudflare Workers the logger therefore passes each entry as an object, so `event`, `level`, `requestId` and the other keys are filterable in the Observability view. Under a Node server it writes the same entry as one JSON string per line, and in development as a readable single line.

## Level

`LOG_LEVEL` accepts `error`, `warn`, `info` and `debug`. Production gets `info` from `vars` in `wrangler.jsonc`, and the local Workers preview gets `debug` from `.dev.vars`. Unset, it is `info` in production and `debug` everywhere else. To debug production for a short while, change the value in `wrangler.jsonc` and deploy, then change it back: an edit made in the dashboard is overwritten by the next deploy, because `wrangler.jsonc` is the source of truth.

## Event names

Events are named `<area>.<what_happened>` in lowercase snake case and declared as constants before anything logs them, never written as a literal at the call site:

| Constant | File | Examples |
|---|---|---|
| `HTTP_LOG_EVENT` | `src/lib/http/log-event.ts` | `http.request_rejected` (an expected error, logged at info) and `http.request_failed` (an unexpected error, logged at error) |
| `LEAD_LOG_EVENT` | `src/lib/leads/log-event.ts` | `lead.saved`, `lead.rate_limited`, `lead.turnstile_failed`, `lead.storage_failed`, `lead.email_failed` |
| `CMS_LOG_EVENT` | `src/lib/cms/log-event.ts` | `cms.login_failed`, `cms.login_rate_limited`, `cms.article_published`, `cms.storage_unavailable` |

Use `error` for a failure someone has to look at, `warn` for a degraded but handled situation, `info` for notable business and security events, and `debug` for detail that only helps during development.

## Redaction

Before an entry is written, the value of every key listed in `REDACT_KEYS` (`src/lib/logger/redact.ts`) is replaced with `[redacted]`, matching key names without regard to case at any depth up to six levels. Errors are first turned into their name, message, code, stack and up to three levels of cause, and then redacted the same way.

| Keys | Why |
|---|---|
| `authorization`, `cookie`, `set-cookie` | A bearer token or a session cookie is a working credential |
| `password`, `passwordhash`, `secret`, `sessionsecret` | CMS credentials, never wanted in a log |
| `token`, `turnstiletoken`, `apikey`, `api_key` | Single-use tokens and provider keys outlive the request in a log |
| `connectionstring` | A database error commonly carries its connection string |
| `email`, `phone`, `whatsapp`, `ip` | Personal data of visitors who sent an enquiry |

Redaction is not a substitute for not logging a secret. It covers the names listed, and a field with a new name is not covered until someone adds it there. Enquiry content (names, messages) is not logged at all; log the lead reference instead.

## Following one request

Every API route builds a request context whose `requestId` is Cloudflare's `cf-ray` header, or a random UUID where there is none, as in local development. Error responses carry it twice: in the `X-Request-Id` header and as `error.reference` in the JSON body (`{ "error": { "code", "message", "fields", "reference" } }`). The same value is logged as `requestId` with `http.request_rejected`, `http.request_failed` and the lead and CMS events.

To investigate a report, ask for the reference shown with the error and search Observability for it. The same Ray ID appears on Cloudflare's own error pages and in the dashboard's security events, so one ID links every layer.

## What is not here

Metrics, tracing and alerting. Workers Logs answers what happened to a request; nothing pages anyone yet. Until alerting exists, look at Observability after every deploy and whenever someone reports a problem.
