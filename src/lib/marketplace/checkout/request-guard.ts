import "server-only";
import { A, S } from "@mobily/ts-belt";
import {
	LOCAL_CLIENT_ADDRESS,
	trustedClientAddress,
} from "@/lib/leads/client-address";
import { isProductionRuntime, isTrustedProxy } from "@/lib/leads/configuration";
import { allowedLeadOrigin } from "@/lib/leads/origin";
import { HTTP_HEADER } from "@/shared/http";
import { marketplaceEnvironment } from "../environment";
import { marketplaceForbidden, marketplaceUnavailable } from "../errors";
import { MARKETPLACE_MESSAGE } from "@/messages";

const ALLOWED_FETCH_SITES: readonly string[] = ["same-origin", "none"];

export const requireMarketplaceOrigin = (request: Request): void => {
	const origin = request.headers.get(HTTP_HEADER.ORIGIN);
	const fetchSite = request.headers.get(HTTP_HEADER.SEC_FETCH_SITE);
	const crossSite =
		fetchSite !== null && !A.includes(ALLOWED_FETCH_SITES, fetchSite);
	const allowed = allowedLeadOrigin(
		origin,
		request.url,
		request.headers.get(HTTP_HEADER.HOST),
		marketplaceEnvironment().env.NEXT_PUBLIC_SITE_URL,
	);
	if (crossSite || !allowed) {
		throw marketplaceForbidden();
	}
};

export const marketplaceClientAddress = (request: Request): string => {
	const runtime = marketplaceEnvironment();
	const address = trustedClientAddress(request, {
		cloudflare: runtime.cloudflare,
		trustedProxy: isTrustedProxy(),
	});
	if (S.isNotEmpty(address)) {
		return address;
	}
	if (!runtime.cloudflare && !isProductionRuntime()) {
		return LOCAL_CLIENT_ADDRESS;
	}
	throw marketplaceUnavailable(MARKETPLACE_MESSAGE.ERROR.RUNTIME_UNAVAILABLE);
};
