import { handleRoute } from "@/lib/http";
import {
	sessionCookieHeader,
	sessionTokenFromRequest,
} from "@/lib/marketplace/auth/cookie";
import { optionalCustomerSession } from "@/lib/marketplace/auth/current-customer";
import {
	ACCOUNT_HEADER,
	accountContext,
	accountJson,
} from "@/lib/marketplace/auth/http";
import { HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";

export const dynamic = "force-dynamic";

export const GET = async (request: Request): Promise<Response> => {
	const context = accountContext(MARKETPLACE_API_ROUTE.AUTH_SESSION, request);
	return handleRoute(context, async (): Promise<Response> => {
		const session = await optionalCustomerSession(request);
		const token = sessionTokenFromRequest(request);
		return session && token
			? accountJson(
					{ authenticated: true, customer: session.customer },
					HTTP_STATUS.OK,
					{ [ACCOUNT_HEADER.SET_COOKIE]: sessionCookieHeader(token) },
				)
			: accountJson({ authenticated: false, customer: null }, HTTP_STATUS.OK);
	});
};
