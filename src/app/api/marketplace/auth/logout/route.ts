import { handleRoute } from "@/lib/http";
import {
	expiredSessionCookieHeader,
	sessionTokenFromRequest,
} from "@/lib/marketplace/auth/cookie";
import {
	ACCOUNT_HEADER,
	accountContext,
	accountJson,
} from "@/lib/marketplace/auth/http";
import { logoutCustomer } from "@/lib/marketplace/auth/login";
import { requireMarketplaceOrigin } from "@/lib/marketplace/checkout/request-guard";
import { marketplaceDatabase } from "@/lib/marketplace/database";
import { HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";

export const dynamic = "force-dynamic";

export const POST = async (request: Request): Promise<Response> => {
	const context = accountContext(MARKETPLACE_API_ROUTE.AUTH_LOGOUT, request);
	return handleRoute(context, async (): Promise<Response> => {
		requireMarketplaceOrigin(request);
		await logoutCustomer(
			await marketplaceDatabase(),
			sessionTokenFromRequest(request),
		);
		return accountJson({ signedOut: true }, HTTP_STATUS.OK, {
			[ACCOUNT_HEADER.SET_COOKIE]: expiredSessionCookieHeader(),
		});
	});
};
