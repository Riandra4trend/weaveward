import { A, D, G, S } from "@mobily/ts-belt";
import {
	flagValue,
	optionValue,
	parseArgs,
	type TArgSpec,
} from "../lib/args.mjs";
import {
	DKIM_KEY_MARKER,
	DKIM_SELECTOR_PATTERN,
	isZohoRegion,
	type TZohoRegion,
	ZOHO_REGIONS,
	ZOHO_VERIFICATION_PATTERN,
	ZOHO_VERIFICATION_PREFIX,
} from "./zoho-constants.mjs";

export const ZONE_FLAG = {
	APPLY: "apply",
	CREATE_ZONE: "create-zone",
	HELP: "help",
} as const;

export const ZONE_OPTION = {
	ZOHO_REGION: "zoho-region",
	ZOHO_VERIFY: "zoho-verify",
	ZOHO_DKIM_SELECTOR: "zoho-dkim-selector",
	ZOHO_DKIM_VALUE: "zoho-dkim-value",
} as const;

export type TDkimInput = {
	selector: string;
	value: string;
};

export type TZoneOptions = {
	apply: boolean;
	createZone: boolean;
	help: boolean;
	zohoRegion: TZohoRegion | undefined;
	zohoVerification: string | undefined;
	dkim: TDkimInput | undefined;
};

export type TZoneOptionsResult = {
	options: TZoneOptions;
	errors: readonly string[];
};

export type TZoneEnvironment = {
	token: string;
	accountId: string;
};

export type TZoneEnvironmentResult = {
	environment: TZoneEnvironment | undefined;
	missing: readonly string[];
};

const TOKEN_VARIABLE = "CLOUDFLARE_API_TOKEN";
const ACCOUNT_VARIABLE = "CLOUDFLARE_ACCOUNT_ID";
const SURROUNDING_QUOTES = /^["']|["']$/g;
const REGION_SEPARATOR = ", ";
const EMPTY = "";

const OPTION_ERROR = {
	REGION: (value: string): string =>
		`--zoho-region "${value}" is not one of ${A.join(ZOHO_REGIONS, REGION_SEPARATOR)}.`,
	VERIFY:
		"--zoho-verify must look like zoho-verification=zb12345678.zmverify.zoho.com.",
	DKIM_PAIR: "Pass --zoho-dkim-selector and --zoho-dkim-value together.",
	DKIM_SELECTOR:
		"--zoho-dkim-selector may contain only letters, digits and dashes.",
	DKIM_VALUE:
		'--zoho-dkim-value must be the full TXT value from Zoho, including "p=".',
} as const;

const SPEC: TArgSpec = {
	flags: D.values(ZONE_FLAG),
	options: D.values(ZONE_OPTION),
};

const cleaned = (value: string | undefined): string | undefined =>
	G.isNullable(value)
		? undefined
		: S.trim(S.replaceByRe(S.trim(value), SURROUNDING_QUOTES, EMPTY));

const verificationValue = (value: string | undefined): string | undefined =>
	G.isNullable(value) || S.startsWith(value, ZOHO_VERIFICATION_PREFIX)
		? value
		: `${ZOHO_VERIFICATION_PREFIX}${value}`;

const regionErrors = (region: string | undefined): readonly string[] =>
	G.isNullable(region) || isZohoRegion(region)
		? []
		: [OPTION_ERROR.REGION(region)];

const verificationErrors = (value: string | undefined): readonly string[] =>
	G.isNullable(value) || ZOHO_VERIFICATION_PATTERN.test(value)
		? []
		: [OPTION_ERROR.VERIFY];

const dkimErrors = (
	selector: string | undefined,
	value: string | undefined,
): readonly string[] =>
	G.isNullable(selector) && G.isNullable(value)
		? []
		: [
				...(G.isNullable(selector) || G.isNullable(value)
					? [OPTION_ERROR.DKIM_PAIR]
					: []),
				...(G.isNotNullable(selector) && !DKIM_SELECTOR_PATTERN.test(selector)
					? [OPTION_ERROR.DKIM_SELECTOR]
					: []),
				...(G.isNotNullable(value) && !S.includes(value, DKIM_KEY_MARKER)
					? [OPTION_ERROR.DKIM_VALUE]
					: []),
			];

export const parseZoneOptions = (
	argv: readonly string[],
): TZoneOptionsResult => {
	const parsed = parseArgs(argv, SPEC);
	const region = cleaned(optionValue(parsed, ZONE_OPTION.ZOHO_REGION));
	const verification = verificationValue(
		cleaned(optionValue(parsed, ZONE_OPTION.ZOHO_VERIFY)),
	);
	const selector = cleaned(optionValue(parsed, ZONE_OPTION.ZOHO_DKIM_SELECTOR));
	const dkimValue = cleaned(optionValue(parsed, ZONE_OPTION.ZOHO_DKIM_VALUE));
	return {
		options: {
			apply: flagValue(parsed, ZONE_FLAG.APPLY),
			createZone: flagValue(parsed, ZONE_FLAG.CREATE_ZONE),
			help: flagValue(parsed, ZONE_FLAG.HELP),
			zohoRegion:
				G.isNotNullable(region) && isZohoRegion(region) ? region : undefined,
			zohoVerification: verification,
			dkim:
				G.isNotNullable(selector) && G.isNotNullable(dkimValue)
					? { selector, value: dkimValue }
					: undefined,
		},
		errors: [
			...parsed.errors,
			...regionErrors(region),
			...verificationErrors(verification),
			...dkimErrors(selector, dkimValue),
		],
	};
};

const variable = (name: string): string | undefined => {
	const value = process.env[name];
	return G.isString(value) && !S.isEmpty(S.trim(value))
		? S.trim(value)
		: undefined;
};

export const readZoneEnvironment = (): TZoneEnvironmentResult => {
	const token = variable(TOKEN_VARIABLE);
	const accountId = variable(ACCOUNT_VARIABLE);
	return {
		environment:
			G.isNotNullable(token) && G.isNotNullable(accountId)
				? { token, accountId }
				: undefined,
		missing: [
			...(G.isNullable(token) ? [TOKEN_VARIABLE] : []),
			...(G.isNullable(accountId) ? [ACCOUNT_VARIABLE] : []),
		],
	};
};
