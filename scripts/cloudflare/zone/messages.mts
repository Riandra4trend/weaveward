export const ZONE_USAGE: readonly string[] = [
	"Usage: npm run cloudflare:zone -- [options]",
	"",
	"Plans the Cloudflare zone, AI crawler, www redirect and email DNS settings for weaveward.com.",
	"Nothing changes until you pass --apply.",
	"",
	"Environment:",
	"  CLOUDFLARE_API_TOKEN     scoped API token (docs/operations/deployment.md lists the permissions)",
	"  CLOUDFLARE_ACCOUNT_ID    the account that owns weaveward.com",
	"",
	"Options:",
	"  --apply                          write the planned changes",
	"  --create-zone                    add weaveward.com to the account when it is missing",
	"  --zoho-region <region>           us, eu, in, au, jp, ca, sa, sg or ae: Zoho MX, SPF and DMARC",
	"  --zoho-verify <value>            the zoho-verification TXT value from Zoho",
	"  --zoho-dkim-selector <selector>  the DKIM selector created in Zoho (for example zoho)",
	"  --zoho-dkim-value <value>        the DKIM TXT value Zoho shows for that selector",
	"  --help                           show this help",
];

export const ZONE_MESSAGE = {
	TITLE: "Weaveward Cloudflare zone setup",
	MODE_PLAN:
		"Plan only: nothing is changed. Re-run with --apply to make the planned changes.",
	MODE_APPLY: "Apply mode: planned changes are written to Cloudflare.",
	MISSING_VARIABLE: (name: string): string =>
		`${name} is not set. docs/operations/deployment.md explains how to create it.`,
	READ_FAILED: (what: string, reason: string): string =>
		`Could not read ${what}: ${reason}`,
	CHANGE_FAILED: (what: string, reason: string): string =>
		`${what} failed: ${reason}`,
	SUMMARY: (
		planned: number,
		done: number,
		warnings: number,
		failed: number,
	): string =>
		`Summary: ${planned} planned, ${done} changed, ${warnings} warnings, ${failed} failed.`,
	SECTION_ZONE: "Zone weaveward.com",
	ZONES_LABEL: "the zones in this account",
	ZONE_ACTIVE: (id: string, plan: string): string =>
		`Zone is active (id ${id}, plan ${plan})`,
	ZONE_PENDING: (status: string): string =>
		`Zone status is "${status}". Cloudflare activates it once the registrar uses the Cloudflare nameservers.`,
	ZONE_NAMESERVERS: (servers: string): string =>
		`Nameservers to set at the registrar: ${servers}`,
	ZONE_DNSSEC:
		"Turn DNSSEC off at the registrar before switching nameservers, then re-run this script once Cloudflare reports the zone as active.",
	ZONE_MISSING: "This account has no zone named weaveward.com.",
	ZONE_CREATE_HINT:
		"Add it in the dashboard, or re-run with --create-zone --apply. A domain bought through Cloudflare Registrar already has a zone, so check CLOUDFLARE_ACCOUNT_ID first.",
	ZONE_CREATE: "Create zone weaveward.com (full setup, Free plan)",
	ZONE_EXISTS_IGNORED: "--create-zone ignored: the zone already exists",
	ZONE_STOP: "Stopping here: the remaining steps need an active zone.",
	UNKNOWN: "unknown",
	SECTION_SETTINGS: "Zone settings (SSL/TLS, HTTPS, protocols)",
	SETTING_LABEL: (id: string): string => `zone setting ${id}`,
	SETTING_OK: (id: string, value: string): string => `${id} is ${value}`,
	SETTING_CHANGE: (id: string, from: string, to: string): string =>
		`Set ${id} from ${from} to ${to}`,
	SETTING_LOCKED: (id: string, value: string, wanted: string): string =>
		`${id} is ${value} and Cloudflare marks it read-only here; wanted ${wanted}`,
	SECTION_BOTS: "AI crawlers and bot settings",
	BOTS_LABEL: "bot management settings",
	BOTS_OK:
		"Search, Agent and Training crawlers are allowed; AI Labyrinth, managed robots.txt, Bot Preference Sync and Bot Fight Mode are off",
	BOTS_REPORTED_OK:
		"Every bot setting this zone reports already has the expected value",
	BOTS_NONE_OFFERED:
		"The zone's bot settings include none of the AI crawler fields. Check Security > Settings > Bot traffic by hand: Search, Agent and Training on Allow, AI Labyrinth and Bot Fight Mode off.",
	BOTS_CHANGE: (fields: string): string => `Update bot management: ${fields}`,
	BOTS_NOT_OFFERED: (fields: string): string =>
		`Not part of this zone's bot settings, left alone: ${fields}`,
	BOTS_VERIFIED:
		"Read back the bot settings: every requested value is in place",
	BOTS_DRIFT: (fields: string): string =>
		`Read back the bot settings: still different: ${fields}`,
	WAF_NONE: "No WAF custom rules exist, so AI Crawl Control blocks nothing",
	WAF_CLEAR: 'No "AI Crawl Control" rule among the WAF custom rules',
	WAF_FOUND: (action: string, state: string): string =>
		`Found the "AI Crawl Control" WAF custom rule (action ${action}, ${state}). It blocks every crawler marked Block in AI Crawl Control > Crawlers; set them to Allow there.`,
	WAF_UNREADABLE: (reason: string): string =>
		`Could not read the WAF custom rules (${reason}). Add Zone WAF Read to the token, or check Security > Security rules > Custom rules for a rule named "AI Crawl Control".`,
	RULE_ENABLED: "enabled",
	RULE_DISABLED: "disabled",
} as const;
