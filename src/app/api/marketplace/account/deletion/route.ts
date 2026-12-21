import { handleRoute } from "@/lib/http";
import { requestCustomerDeletion } from "@/lib/marketplace/auth/account";
import { requireCustomerSession } from "@/lib/marketplace/auth/current-customer";
import { authDeps } from "@/lib/marketplace/auth/deps";
import {
	accountContext,
	accountJson,
	readAccountInput,
} from "@/lib/marketplace/auth/http";
import { deletionInputSchema } from "@/lib/marketplace/auth/schema";
import { requireMarketplaceOrigin } from "@/lib/marketplace/checkout/request-guard";
import { HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_ACCOUNT_API_ROUTE } from "@/shared/marketplace-account-routes";

export const dynamic = "force-dynamic";

export const POST = async (request: Request): Promise<Response> => {
	const context = accountContext(
		MARKETPLACE_ACCOUNT_API_ROUTE.ACCOUNT_DELETION,
		request,
	);
	return handleRoute(context, async (): Promise<Response> => {
		requireMarketplaceOrigin(request);
		const session = await requireCustomerSession(request);
		const input = await readAccountInput(request, deletionInputSchema);
		await requestCustomerDeletion(await authDeps(), session, input, Date.now());
		return accountJson({ requested: true }, HTTP_STATUS.ACCEPTED);
	});
};
