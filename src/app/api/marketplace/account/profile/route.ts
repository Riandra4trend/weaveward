import { handleRoute } from "@/lib/http";
import { updateCustomerName } from "@/lib/marketplace/auth/account";
import { requireCustomerSession } from "@/lib/marketplace/auth/current-customer";
import { authDeps } from "@/lib/marketplace/auth/deps";
import {
	accountContext,
	accountJson,
	readAccountInput,
} from "@/lib/marketplace/auth/http";
import { profileInputSchema } from "@/lib/marketplace/auth/schema";
import { requireMarketplaceOrigin } from "@/lib/marketplace/checkout/request-guard";
import { HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";

export const dynamic = "force-dynamic";

export const PATCH = async (request: Request): Promise<Response> => {
	const context = accountContext(
		MARKETPLACE_API_ROUTE.ACCOUNT_PROFILE,
		request,
	);
	return handleRoute(context, async (): Promise<Response> => {
		requireMarketplaceOrigin(request);
		const session = await requireCustomerSession(request);
		const input = await readAccountInput(request, profileInputSchema);
		const customer = await updateCustomerName(
			await authDeps(),
			session,
			input,
			Date.now(),
		);
		return accountJson({ customer }, HTTP_STATUS.OK);
	});
};
