import "server-only";
import { G } from "@mobily/ts-belt";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { ELeadConfigurationInvalid } from "./errors";

export const LEAD_SETTING = {
	CLOUDFLARE_CONTEXT: "CLOUDFLARE_CONTEXT",
	LEADS_DB: "LEADS_DB",
	LEAD_IP_SALT: "LEAD_IP_SALT",
	TRUST_PROXY: "TRUST_PROXY",
	TURNSTILE_SECRET_KEY: "TURNSTILE_SECRET_KEY",
	TURNSTILE_SITE_KEY: "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
} as const;

export type TLeadSetting = (typeof LEAD_SETTING)[keyof typeof LEAD_SETTING];

export type TLeadRunMeta = {
	changes?: number;
};

export type TLeadRunResult = {
	meta: TLeadRunMeta;
};

export type TLeadStatement = {
	bind: (...values: (string | number)[]) => TLeadStatement;
	run: () => Promise<TLeadRunResult>;
};

export type TLeadDatabase = {
	prepare: (sql: string) => TLeadStatement;
};

export type TLeadEnvironment = {
	LEADS_DB?: TLeadDatabase;
	LEAD_IP_SALT?: string;
	TURNSTILE_SECRET_KEY?: string;
	RESEND_API_KEY?: string;
	LEAD_NOTIFICATION_EMAIL?: string;
	LEAD_EMAIL_FROM?: string;
};

export type TLeadRuntime = {
	cloudflare: boolean;
	env: TLeadEnvironment;
};

const WORKERS_USER_AGENT = "Cloudflare-Workers";

const isWorkersRuntime = (): boolean =>
	G.isNotNullable(globalThis.navigator) &&
	globalThis.navigator.userAgent === WORKERS_USER_AGENT;

export const leadEnvironment = (): TLeadRuntime => {
	try {
		return {
			cloudflare: true,
			env: getCloudflareContext().env as TLeadEnvironment,
		};
	} catch (cause) {
		if (isWorkersRuntime()) {
			throw new ELeadConfigurationInvalid(
				[LEAD_SETTING.CLOUDFLARE_CONTEXT],
				cause,
			);
		}
		return { cloudflare: false, env: process.env as TLeadEnvironment };
	}
};
