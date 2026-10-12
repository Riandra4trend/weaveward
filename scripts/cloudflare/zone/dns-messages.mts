export const DNS_MESSAGE = {
	RECORDS_LABEL: (name: string): string => `the DNS records for ${name}`,
	CREATE_RECORD: (type: string, name: string, content: string): string =>
		`Create ${type} ${name} ${content}`,
	UPDATE_RECORD: (
		type: string,
		name: string,
		from: string,
		to: string,
	): string => `Update ${type} ${name} from ${from} to ${to}`,
	RECORD_OK: (type: string, name: string, content: string): string =>
		`${type} ${name} ${content} is in place`,
	PROXIED: "(proxied)",
	DNS_ONLY: "(DNS only)",
	PRIORITY: (priority: number): string => `priority ${priority}`,
	SECTION_WWW: "www.weaveward.com redirect to https://weaveward.com",
	WWW_CNAME_PROXIED: (target: string): string =>
		`www.weaveward.com is a proxied CNAME to ${target}. The redirect rule still applies, so no placeholder record is added.`,
	WWW_CNAME_DNS_ONLY: (target: string): string =>
		`www.weaveward.com is a DNS-only CNAME to ${target}, so visitors bypass Cloudflare and never see the redirect. Delete it in DNS > Records, then re-run.`,
	WWW_UNPROXIED_A: (content: string): string =>
		`www.weaveward.com has a DNS-only A record (${content}). IPv4 visitors bypass Cloudflare and miss the redirect; delete it or turn the proxy on.`,
	REDIRECT_LABEL: "the dynamic redirect rules",
	REDIRECT_CREATE_RULESET:
		"Create the redirect ruleset with the www to apex rule (301, keeps path and query)",
	REDIRECT_ADD_RULE:
		"Add the www to apex redirect rule (301, keeps path and query)",
	REDIRECT_UPDATE_RULE:
		"Update the www to apex redirect rule to the expected definition",
	REDIRECT_OK: "The www to apex redirect rule is in place",
	REDIRECT_OTHER: (description: string): string =>
		`Another redirect rule also mentions www.weaveward.com ("${description}"); check it does not conflict`,
	SECTION_MAIL: "Email DNS (Zoho Mail at the apex)",
	MAIL_NO_FLAGS:
		"No Zoho options given, so only the checks ran. docs/operations/email.md lists the --zoho-* options to pass.",
	EMAIL_ROUTING_FOUND: (hosts: string): string =>
		`Cloudflare Email Routing MX records are on weaveward.com (${hosts}). Email Routing cannot share the apex with Zoho: disable it in Email > Email Routing > Settings, then re-run.`,
	EMAIL_ROUTING_NONE:
		"Cloudflare Email Routing is not using the apex MX records",
	MX_SKIPPED: "Skipping Zoho MX and SPF until Email Routing is off",
	MX_FOREIGN: (host: string, priority: number): string =>
		`MX ${host} (priority ${priority}) is not a Zoho server for this region. Delete it in DNS > Records or mail may go astray.`,
	SPF_MULTIPLE:
		"weaveward.com has more than one SPF record, which makes SPF fail everywhere. Merge them into one record by hand, then re-run.",
	SPF_OK: (record: string): string => `SPF already includes Zoho: ${record}`,
	SPF_CREATE: (record: string): string =>
		`Create SPF TXT weaveward.com "${record}"`,
	SPF_MERGE: (from: string, to: string): string =>
		`Merge Zoho into the SPF record: "${from}" becomes "${to}"`,
	DMARC_EXISTS: (record: string): string =>
		`DMARC record kept as it is: ${record}`,
	VERIFY_LABEL: "Zoho domain verification TXT",
	DKIM_LABEL: (selector: string): string =>
		`Zoho DKIM TXT for selector ${selector}`,
	TXT_OK: (label: string): string => `${label} is in place`,
	TXT_CREATE: (label: string, name: string): string =>
		`Create ${label} at ${name}`,
	TXT_UPDATE: (label: string, name: string): string =>
		`Replace the value of ${label} at ${name}`,
} as const;
