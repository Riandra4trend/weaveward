import { D } from "@mobily/ts-belt";
import { flagValue, parseArgs, type TArgSpec } from "../lib/args.mjs";

export const BOOTSTRAP_FLAG = {
	APPLY: "apply",
	OVERWRITE_SECRETS: "overwrite-secrets",
	HELP: "help",
} as const;

export type TBootstrapOptions = {
	apply: boolean;
	overwriteSecrets: boolean;
	help: boolean;
};

export type TBootstrapOptionsResult = {
	options: TBootstrapOptions;
	errors: readonly string[];
};

export type TBootstrapContext = {
	apply: boolean;
	overwriteSecrets: boolean;
	accountId: string;
};

const SPEC: TArgSpec = { flags: D.values(BOOTSTRAP_FLAG), options: [] };

export const parseBootstrapOptions = (
	argv: readonly string[],
): TBootstrapOptionsResult => {
	const parsed = parseArgs(argv, SPEC);
	return {
		options: {
			apply: flagValue(parsed, BOOTSTRAP_FLAG.APPLY),
			overwriteSecrets: flagValue(parsed, BOOTSTRAP_FLAG.OVERWRITE_SECRETS),
			help: flagValue(parsed, BOOTSTRAP_FLAG.HELP),
		},
		errors: parsed.errors,
	};
};
