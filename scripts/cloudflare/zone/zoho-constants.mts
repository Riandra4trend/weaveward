import { A, D } from "@mobily/ts-belt";
import { ZONE_NAME } from "./constants.mjs";

export const ZOHO_REGION = {
	US: "us",
	EU: "eu",
	IN: "in",
	AU: "au",
	JP: "jp",
	CA: "ca",
	SA: "sa",
	SG: "sg",
	AE: "ae",
} as const;

export type TZohoRegion = (typeof ZOHO_REGION)[keyof typeof ZOHO_REGION];

export const ZOHO_REGIONS: readonly TZohoRegion[] = D.values(ZOHO_REGION);

const ZOHO_MAIL_DOMAIN: Readonly<Record<TZohoRegion, string>> = {
	[ZOHO_REGION.US]: "zoho.com",
	[ZOHO_REGION.EU]: "zoho.eu",
	[ZOHO_REGION.IN]: "zoho.in",
	[ZOHO_REGION.AU]: "zoho.com.au",
	[ZOHO_REGION.JP]: "zoho.jp",
	[ZOHO_REGION.CA]: "zohocloud.ca",
	[ZOHO_REGION.SA]: "zoho.sa",
	[ZOHO_REGION.SG]: "zoho.sg",
	[ZOHO_REGION.AE]: "zoho.ae",
};

export type TMxTarget = {
	host: string;
	priority: number;
};

type TMxSlot = {
	prefix: string;
	priority: number;
};

const ZOHO_MX_SLOTS: readonly TMxSlot[] = [
	{ prefix: "mx", priority: 10 },
	{ prefix: "mx2", priority: 20 },
	{ prefix: "mx3", priority: 50 },
];

const SPF_INCLUDE_PREFIX = "include:";

export const zohoMxTargets = (region: TZohoRegion): readonly TMxTarget[] =>
	A.map(
		ZOHO_MX_SLOTS,
		(slot: TMxSlot): TMxTarget => ({
			host: `${slot.prefix}.${ZOHO_MAIL_DOMAIN[region]}`,
			priority: slot.priority,
		}),
	);

export const zohoSpfInclude = (region: TZohoRegion): string =>
	`${SPF_INCLUDE_PREFIX}${ZOHO_MAIL_DOMAIN[region]}`;

export const isZohoRegion = (value: string): value is TZohoRegion =>
	A.includes(ZOHO_REGIONS, value as TZohoRegion);

export const EMAIL_ROUTING_MX_SUFFIX = ".mx.cloudflare.net";

export const SPF_VERSION = "v=spf1";

export const SPF_SOFT_FAIL = "~all";

export const SPF_ALL_MECHANISM = /^[~?+-]?all$/i;

export const DMARC_HOSTNAME = `_dmarc.${ZONE_NAME}`;

export const DMARC_VERSION = "v=DMARC1";

export const DMARC_RECORD =
	"v=DMARC1; p=none; rua=mailto:business@weaveward.com";

export const ZOHO_VERIFICATION_PREFIX = "zoho-verification=";

export const ZOHO_VERIFICATION_PATTERN =
	/^zoho-verification=zb[0-9A-Za-z]+\.zmverify\.zoho(?:cloud)?(?:\.[a-z]{2,3})+$/;

export const DKIM_SELECTOR_PATTERN = /^[A-Za-z0-9][A-Za-z0-9-]{0,62}$/;

export const DKIM_KEY_MARKER = "p=";

export const dkimHostname = (selector: string): string =>
	`${selector}._domainkey.${ZONE_NAME}`;
