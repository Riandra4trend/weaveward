import "server-only";
import { A, pipe } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import { logger } from "@/lib/logger";
import {
	LEAD_SETTING,
	leadEnvironment,
	type TLeadEnvironment,
	type TLeadRuntime,
	type TLeadSetting,
} from "./environment";
import {
	ELeadConfigurationInvalid,
	ELeadUnavailable,
	LEAD_OUTAGE,
} from "./errors";
import { LEAD_LOG_EVENT } from "./log-event";

export type TLeadConfigurationOptions = {
	production: boolean;
	trustedProxy: boolean;
	turnstileSiteKey: string;
};

type TSettingCheck = {
	setting: TLeadSetting;
	missing: boolean;
};

const PRODUCTION = "production";
const ENABLED = "true";

export const isProductionRuntime = (): boolean =>
	process.env.NODE_ENV === PRODUCTION;

export const isTrustedProxy = (): boolean =>
	process.env.TRUST_PROXY === ENABLED;

export const leadConfigurationOptions = (): TLeadConfigurationOptions => ({
	production: isProductionRuntime(),
	trustedProxy: isTrustedProxy(),
	turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "",
});

const settingChecks = (
	cloudflare: boolean,
	env: TLeadEnvironment,
	options: TLeadConfigurationOptions,
): readonly TSettingCheck[] => [
	{ setting: LEAD_SETTING.LEADS_DB, missing: cloudflare && !env.LEADS_DB },
	{
		setting: LEAD_SETTING.LEAD_IP_SALT,
		missing: (cloudflare || options.production) && !env.LEAD_IP_SALT,
	},
	{
		setting: LEAD_SETTING.TRUST_PROXY,
		missing: !cloudflare && options.production && !options.trustedProxy,
	},
	{
		setting: LEAD_SETTING.TURNSTILE_SECRET_KEY,
		missing: !env.TURNSTILE_SECRET_KEY && Boolean(options.turnstileSiteKey),
	},
	{
		setting: LEAD_SETTING.TURNSTILE_SITE_KEY,
		missing: Boolean(env.TURNSTILE_SECRET_KEY) && !options.turnstileSiteKey,
	},
];

export const missingLeadSettings = (
	cloudflare: boolean,
	env: TLeadEnvironment,
	options: TLeadConfigurationOptions,
): readonly TLeadSetting[] =>
	pipe(
		settingChecks(cloudflare, env, options),
		A.filter((check: TSettingCheck): boolean => check.missing),
		A.map((check: TSettingCheck): TLeadSetting => check.setting),
	);

export const assertLeadConfiguration = (
	cloudflare: boolean,
	env: TLeadEnvironment,
	options: TLeadConfigurationOptions = leadConfigurationOptions(),
): void => {
	const missing = missingLeadSettings(cloudflare, env, options);
	if (A.isNotEmpty(missing)) {
		throw new ELeadConfigurationInvalid(missing);
	}
};

const missingSettingsOf = (error: unknown): readonly TLeadSetting[] =>
	match(error)
		.with(
			P.instanceOf(ELeadConfigurationInvalid),
			(invalid): readonly TLeadSetting[] => invalid.missing,
		)
		.otherwise((): readonly TLeadSetting[] => []);

export const resolveLeadRuntime = (requestId: string): TLeadRuntime => {
	try {
		const runtime = leadEnvironment();
		assertLeadConfiguration(runtime.cloudflare, runtime.env);
		return runtime;
	} catch (error) {
		logger.error(LEAD_LOG_EVENT.CONFIGURATION_INVALID, {
			requestId,
			missing: missingSettingsOf(error),
			error,
		});
		throw new ELeadUnavailable(LEAD_OUTAGE.CONFIGURATION, error);
	}
};
