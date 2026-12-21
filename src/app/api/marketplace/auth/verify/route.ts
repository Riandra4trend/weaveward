import { handleRoute } from "@/lib/http";
import { sessionCookieHeader } from "@/lib/marketplace/auth/cookie";
import { authDeps } from "@/lib/marketplace/auth/deps";
import {
	ACCOUNT_HEADER,
	accountContext,
	accountJson,
	readAccountInput,
} from "@/lib/marketplace/auth/http";
import { tokenInputSchema } from "@/lib/marketplace/auth/schema";
import { verifyCustomerEmail } from "@/lib/marketplace/auth/verify";
import { requireMarketplaceOrigin } from "@/lib/marketplace/checkout/request-guard";
import { HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";

export const dynamic = "force-dynamic";

export const POST = async (request: Request): Promise<Response> => {
	const context = accountContext(MARKETPLACE_API_ROUTE.AUTH_VERIFY, request);
	return handleRoute(context, async (): Promise<Response> => {
		requireMarketplaceOrigin(request);
		const input = await readAccountInput(request, tokenInputSchema);
		const result = await verifyCustomerEmail(
			await authDeps(),
			input.token,
			Date.now(),
		);
		return accountJson({ customer: result.customer }, HTTP_STATUS.OK, {
			[ACCOUNT_HEADER.SET_COOKIE]: sessionCookieHeader(result.session.token),
		});
	});
};
