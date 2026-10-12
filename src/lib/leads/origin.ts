import { A, G, O, pipe, S } from "@mobily/ts-belt";

const WEB_PROTOCOLS: readonly string[] = ["http:", "https:"];

const isWebOrigin = (submitted: URL, origin: string): boolean =>
	A.includes(WEB_PROTOCOLS, submitted.protocol) && submitted.origin === origin;

const sameHost = (submitted: URL, host: string | null): boolean =>
	G.isString(host) &&
	S.isNotEmpty(host) &&
	S.toLowerCase(submitted.host) === S.toLowerCase(S.trim(host));

const sameConfiguredOrigin = (
	submitted: URL,
	configuredUrl: string | undefined,
): boolean =>
	G.isString(configuredUrl) &&
	S.isNotEmpty(configuredUrl) &&
	submitted.origin === new URL(configuredUrl).origin;

const originMatches = (
	origin: string,
	requestUrl: string,
	host: string | null,
	configuredUrl: string | undefined,
): boolean => {
	const submitted = new URL(origin);
	return (
		isWebOrigin(submitted, origin) &&
		(submitted.origin === new URL(requestUrl).origin ||
			sameHost(submitted, host) ||
			sameConfiguredOrigin(submitted, configuredUrl))
	);
};

export const allowedLeadOrigin = (
	origin: string | null,
	requestUrl: string,
	host: string | null,
	configuredUrl?: string,
): boolean =>
	G.isString(origin) &&
	pipe(
		O.fromExecution((): boolean =>
			originMatches(origin, requestUrl, host, configuredUrl),
		),
		O.getWithDefault<boolean>(false),
	);
