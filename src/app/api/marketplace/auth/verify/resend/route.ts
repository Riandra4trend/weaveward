import { handleRoute } from "@/lib/http";
import { requireCustomerSession } from "@/lib/marketplace/auth/current-customer";
import { authDeps } from "@/lib/marketplace/auth/deps";
import { accountContext, accountJson } from "@/lib/marketplace/auth/http";
import { resendVerification } from "@/lib/marketplace/auth/verify";
import { requireMarketplaceOrigin } from "@/lib/marketplace/checkout/request-guard";
import { HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_ACCOUNT_API_ROUTE } from "@/shared/marketplace-account-routes";

export const dynamic = "force-dynamic";

export const POST = async (request: Request): Promise<Response> => {
	const context = accountContext(
		MARKETPLACE_ACCOUNT_API_ROUTE.AUTH_VERIFY_RESEND,
		request,
	);
	return handleRoute(context, async (): Promise<Response> => {
		requireMarketplaceOrigin(request);
		const session = await requireCustomerSession(request);
		await resendVerification(await authDeps(), session, Date.now());
		return accountJson({ sent: true }, HTTP_STATUS.ACCEPTED);
	});
};
