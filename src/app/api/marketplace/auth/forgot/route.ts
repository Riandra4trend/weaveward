import { handleRoute } from "@/lib/http";
import { authDeps } from "@/lib/marketplace/auth/deps";
import {
	accountContext,
	accountJson,
	readAccountInput,
} from "@/lib/marketplace/auth/http";
import { requestPasswordReset } from "@/lib/marketplace/auth/reset";
import { forgotInputSchema } from "@/lib/marketplace/auth/schema";
import {
	marketplaceClientAddress,
	requireMarketplaceOrigin,
} from "@/lib/marketplace/checkout/request-guard";
import { HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";

export const dynamic = "force-dynamic";

export const POST = async (request: Request): Promise<Response> => {
	const context = accountContext(MARKETPLACE_API_ROUTE.AUTH_FORGOT, request);
	return handleRoute(context, async (): Promise<Response> => {
		requireMarketplaceOrigin(request);
		const input = await readAccountInput(request, forgotInputSchema);
		await requestPasswordReset(
			await authDeps(),
			input,
			marketplaceClientAddress(request),
			Date.now(),
		);
		return accountJson({ accepted: true }, HTTP_STATUS.ACCEPTED);
	});
};
