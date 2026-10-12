import { G, S } from "@mobily/ts-belt";
import type { TEnvValues } from "../lib/dotenv.mjs";
import { SOURCE_MESSAGE } from "./source-messages.mjs";

export const SECRET_NAME = {
	LEAD_IP_SALT: "LEAD_IP_SALT",
	CMS_PASSWORD_HASH: "CMS_PASSWORD_HASH",
	CMS_SESSION_SECRET: "CMS_SESSION_SECRET",
	RESEND_API_KEY: "RESEND_API_KEY",
	LEAD_EMAIL_FROM: "LEAD_EMAIL_FROM",
	LEAD_NOTIFICATION_EMAIL: "LEAD_NOTIFICATION_EMAIL",
	TURNSTILE_SECRET_KEY: "TURNSTILE_SECRET_KEY",
} as const;

export type TSecretName = (typeof SECRET_NAME)[keyof typeof SECRET_NAME];

export const SECRET_ORIGIN = {
	ENVIRONMENT: SOURCE_MESSAGE.ORIGIN_ENVIRONMENT,
	ENV_FILE: SOURCE_MESSAGE.ORIGIN_ENV_FILE,
	GENERATED: SOURCE_MESSAGE.ORIGIN_GENERATED,
} as const;

export type TSecretOrigin = (typeof SECRET_ORIGIN)[keyof typeof SECRET_ORIGIN];

export type TSecretValue = {
	name: TSecretName;
	value: string;
	origin: TSecretOrigin;
};

export type TSourceInput = {
	file: TEnvValues;
	environment: Readonly<Record<string, string | undefined>>;
};

export type TSecretSources = {
	secrets: readonly TSecretValue[];
	problems: readonly string[];
	warnings: readonly string[];
	notes: readonly string[];
};

export type TSourceCheck = {
	secrets?: readonly TSecretValue[];
	problem?: string;
	warning?: string;
	note?: string;
};

export const present = (value: string | undefined): value is string =>
	G.isString(value) && !S.isEmpty(S.trim(value));

export const lookupSecret = (
	input: TSourceInput,
	name: TSecretName,
): TSecretValue | undefined => {
	const fromShell = input.environment[name];
	if (present(fromShell)) {
		return { name, value: fromShell, origin: SECRET_ORIGIN.ENVIRONMENT };
	}
	const fromFile = input.file[name];
	return present(fromFile)
		? { name, value: fromFile, origin: SECRET_ORIGIN.ENV_FILE }
		: undefined;
};

export const publicSetting = (
	input: TSourceInput,
	name: string,
): string | undefined => {
	const value = input.environment[name] ?? input.file[name];
	return present(value) ? S.trim(value) : undefined;
};
