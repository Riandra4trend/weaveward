import { randomBytes } from "node:crypto";
import { A, G, S } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import {
	lookupSecret,
	present,
	publicSetting,
	SECRET_NAME,
	SECRET_ORIGIN,
	type TSecretName,
	type TSecretSources,
	type TSecretValue,
	type TSourceCheck,
	type TSourceInput,
} from "./secret-types.mjs";
import { SOURCE_MESSAGE } from "./source-messages.mjs";

const SALT_BYTES = 48;
const SALT_ENCODING = "base64url";
const MIN_SESSION_SECRET_LENGTH = 32;
const PASSWORD_HASH_PATTERN =
	/^pbkdf2-sha256\$\d+\$[A-Za-z0-9_-]+\$[A-Za-z0-9_-]+$/;
const TURNSTILE_SITE_KEY = "NEXT_PUBLIC_TURNSTILE_SITE_KEY";
const SITE_URL = "NEXT_PUBLIC_SITE_URL";
const PRODUCTION_SITE_URL = "https://weaveward.com";
const TRAILING_SLASH = /\/$/;
const LIST_SEPARATOR = ", ";
const EMPTY = "";
const NONE_MISSING = 0;
const EMAIL_SECRETS: readonly TSecretName[] = [
	SECRET_NAME.RESEND_API_KEY,
	SECRET_NAME.LEAD_EMAIL_FROM,
	SECRET_NAME.LEAD_NOTIFICATION_EMAIL,
];

const cmsHash = (input: TSourceInput): TSourceCheck =>
	match(lookupSecret(input, SECRET_NAME.CMS_PASSWORD_HASH))
		.with(
			P.nullish,
			(): TSourceCheck => ({ problem: SOURCE_MESSAGE.CMS_HASH_MISSING }),
		)
		.when(
			(secret: TSecretValue): boolean =>
				PASSWORD_HASH_PATTERN.test(secret.value),
			(secret: TSecretValue): TSourceCheck => ({ secrets: [secret] }),
		)
		.otherwise(
			(): TSourceCheck => ({ problem: SOURCE_MESSAGE.CMS_HASH_INVALID }),
		);

const cmsSession = (input: TSourceInput): TSourceCheck =>
	match(lookupSecret(input, SECRET_NAME.CMS_SESSION_SECRET))
		.with(
			P.nullish,
			(): TSourceCheck => ({ problem: SOURCE_MESSAGE.CMS_SECRET_MISSING }),
		)
		.when(
			(secret: TSecretValue): boolean =>
				S.length(secret.value) >= MIN_SESSION_SECRET_LENGTH,
			(secret: TSecretValue): TSourceCheck => ({ secrets: [secret] }),
		)
		.otherwise(
			(): TSourceCheck => ({ problem: SOURCE_MESSAGE.CMS_SECRET_SHORT }),
		);

const generatedSalt = (): TSecretValue => ({
	name: SECRET_NAME.LEAD_IP_SALT,
	value: randomBytes(SALT_BYTES).toString(SALT_ENCODING),
	origin: SECRET_ORIGIN.GENERATED,
});

const leadSalt = (input: TSourceInput): TSourceCheck => {
	const provided = input.environment[SECRET_NAME.LEAD_IP_SALT];
	return present(provided)
		? {
				secrets: [
					{
						name: SECRET_NAME.LEAD_IP_SALT,
						value: provided,
						origin: SECRET_ORIGIN.ENVIRONMENT,
					},
				],
			}
		: { secrets: [generatedSalt()], note: SOURCE_MESSAGE.SALT_GENERATED };
};

const email = (input: TSourceInput): TSourceCheck => {
	const found = A.filterMap(
		EMAIL_SECRETS,
		(name: TSecretName): TSecretValue | undefined => lookupSecret(input, name),
	);
	const missing = A.filter(EMAIL_SECRETS, (name: TSecretName): boolean =>
		G.isNullable(lookupSecret(input, name)),
	);
	return match(A.length(missing))
		.with(NONE_MISSING, (): TSourceCheck => ({ secrets: found }))
		.when(
			(count: number): boolean => count === A.length(EMAIL_SECRETS),
			(): TSourceCheck => ({ note: SOURCE_MESSAGE.EMAIL_OFF }),
		)
		.otherwise(
			(): TSourceCheck => ({
				warning: SOURCE_MESSAGE.EMAIL_PARTIAL(A.join(missing, LIST_SEPARATOR)),
			}),
		);
};

const turnstile = (input: TSourceInput): TSourceCheck =>
	match(lookupSecret(input, SECRET_NAME.TURNSTILE_SECRET_KEY))
		.with(
			P.nullish,
			(): TSourceCheck => ({ note: SOURCE_MESSAGE.TURNSTILE_OFF }),
		)
		.when(
			(): boolean => G.isNullable(publicSetting(input, TURNSTILE_SITE_KEY)),
			(): TSourceCheck => ({ warning: SOURCE_MESSAGE.TURNSTILE_SKIPPED }),
		)
		.otherwise((secret: TSecretValue): TSourceCheck => ({ secrets: [secret] }));

const siteUrl = (input: TSourceInput): TSourceCheck => {
	const value = publicSetting(input, SITE_URL);
	return G.isNullable(value) ||
		S.replaceByRe(value, TRAILING_SLASH, EMPTY) === PRODUCTION_SITE_URL
		? {}
		: { warning: SOURCE_MESSAGE.SITE_URL_WRONG(value) };
};

export const resolveSecretSources = (input: TSourceInput): TSecretSources => {
	const checks: readonly TSourceCheck[] = [
		cmsHash(input),
		cmsSession(input),
		leadSalt(input),
		email(input),
		turnstile(input),
		siteUrl(input),
	];
	return {
		secrets: A.flat(
			A.map(
				checks,
				(check: TSourceCheck): readonly TSecretValue[] => check.secrets ?? [],
			),
		),
		problems: A.filterMap(
			checks,
			(check: TSourceCheck): string | undefined => check.problem,
		),
		warnings: A.filterMap(
			checks,
			(check: TSourceCheck): string | undefined => check.warning,
		),
		notes: A.filterMap(
			checks,
			(check: TSourceCheck): string | undefined => check.note,
		),
	};
};
