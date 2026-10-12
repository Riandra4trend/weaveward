import "server-only";
import { A, S } from "@mobily/ts-belt";
import { HTTP_HEADER } from "@/shared/http";
import { cmsEnvironment, isProductionNode } from "./environment";
import { cmsForbiddenOrigin } from "./error";

const ALLOWED_FETCH_SITES: readonly string[] = ["same-origin", "none"];
const LOOPBACK_HOSTS: readonly string[] = ["localhost", "127.0.0.1", "[::1]"];
const WEB_PROTOCOLS: readonly string[] = ["http:", "https:"];
const HTTPS = "https:";

const sameSiteOrigin = (origin: string, request: Request): boolean => {
	const submitted = new URL(origin);
	const actual = new URL(request.url);
	const loopback = A.includes(LOOPBACK_HOSTS, submitted.hostname);
	const host = request.headers.get(HTTP_HEADER.HOST) || actual.host;
	const sameHost = S.toLowerCase(submitted.host) === S.toLowerCase(host);
	const configured = cmsEnvironment().env.NEXT_PUBLIC_SITE_URL;
	const configuredMatch = configured
		? submitted.origin === new URL(configured).origin && sameHost
		: false;
	const secure =
		loopback || !isProductionNode() || submitted.protocol === HTTPS;
	return (
		submitted.origin === origin &&
		A.includes(WEB_PROTOCOLS, submitted.protocol) &&
		secure &&
		(submitted.origin === actual.origin ||
			(sameHost && (loopback || configuredMatch)))
	);
};

const trustedOrigin = (origin: string, request: Request): boolean => {
	try {
		return sameSiteOrigin(origin, request);
	} catch {
		return false;
	}
};

export const requireCmsOrigin = (request: Request): void => {
	const origin = request.headers.get(HTTP_HEADER.ORIGIN);
	const fetchSite = request.headers.get(HTTP_HEADER.SEC_FETCH_SITE);
	const crossSite =
		Boolean(fetchSite) && !A.includes(ALLOWED_FETCH_SITES, fetchSite ?? "");
	if (!origin || crossSite || !trustedOrigin(origin, request)) {
		throw cmsForbiddenOrigin();
	}
};
