import { A, D, G, S } from "@mobily/ts-belt";
import { SITE_URL_DEFAULT } from "../../src/content/site";
import {
	flagValue,
	optionValue,
	parseArgs,
	type TArgSpec,
} from "../cloudflare/lib/args.mjs";

export const INDEXNOW_FLAG = {
	APPLY: "apply",
	HELP: "help",
} as const;

export const INDEXNOW_OPTION = {
	BASE_URL: "base-url",
} as const;

export type TIndexNowOptions = {
	apply: boolean;
	help: boolean;
	baseUrl: string;
};

export type TIndexNowOptionsResult = {
	options: TIndexNowOptions;
	errors: readonly string[];
};

const SPEC: TArgSpec = {
	flags: D.values(INDEXNOW_FLAG),
	options: D.values(INDEXNOW_OPTION),
};

const TRAILING_SLASHES = /\/+$/;

const WEB_PROTOCOLS: readonly string[] = ["https:", "http:"];

const EMPTY = "";

const OPTION_ERROR = {
	BASE_URL: (value: string): string =>
		`--base-url "${value}" is not an http or https URL.`,
} as const;

const isWebUrl = (value: string): boolean => {
	try {
		const url = new URL(value);
		return A.includes(WEB_PROTOCOLS, url.protocol);
	} catch {
		return false;
	}
};

export const parseIndexNowOptions = (
	argv: readonly string[],
): TIndexNowOptionsResult => {
	const parsed = parseArgs(argv, SPEC);
	const requested = optionValue(parsed, INDEXNOW_OPTION.BASE_URL);
	const baseUrl = S.replaceByRe(
		S.trim(requested ?? SITE_URL_DEFAULT),
		TRAILING_SLASHES,
		EMPTY,
	);
	return {
		options: {
			apply: flagValue(parsed, INDEXNOW_FLAG.APPLY),
			help: flagValue(parsed, INDEXNOW_FLAG.HELP),
			baseUrl,
		},
		errors: [
			...parsed.errors,
			...(G.isNullable(requested) || isWebUrl(baseUrl)
				? []
				: [OPTION_ERROR.BASE_URL(requested)]),
		],
	};
};
