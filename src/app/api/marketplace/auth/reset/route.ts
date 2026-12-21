import { handleRoute } from "@/lib/http";
import { expiredSessionCookieHeader } from "@/lib/marketplace/auth/cookie";
import { authDeps } from "@/lib/marketplace/auth/deps";
import {
	ACCOUNT_HEADER,
	accountContext,
	accountJson,
	readAccountInput,
} from "@/lib/marketplace/auth/http";
import { resetCustomerPassword } from "@/lib/marketplace/auth/reset";
import { resetInputSchema } from "@/lib/marketplace/auth/schema";
import { requireMarketplaceOrigin } from "@/lib/marketplace/checkout/request-guard";
import { HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";

export const dynamic = "force-dynamic";

export const POST = async (request: Request): Promise<Response> => {
	const context = accountContext(MARKETPLACE_API_ROUTE.AUTH_RESET, request);
	return handleRoute(context, async (): Promise<Response> => {
		requireMarketplaceOrigin(request);
		const input = await readAccountInput(request, resetInputSchema);
		await resetCustomerPassword(await authDeps(), input, Date.now());
		return accountJson({ reset: true }, HTTP_STATUS.OK, {
			[ACCOUNT_HEADER.SET_COOKIE]: expiredSessionCookieHeader(),
		});
	});
};
