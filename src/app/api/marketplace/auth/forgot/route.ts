import { after } from "next/server";
import { handleRoute } from "@/lib/http";
import { logger } from "@/lib/logger";
import { authDeps } from "@/lib/marketplace/auth/deps";
import {
	accountContext,
	accountJson,
	readAccountInput,
} from "@/lib/marketplace/auth/http";
import {
	reservePasswordReset,
	sendPasswordReset,
} from "@/lib/marketplace/auth/reset";
import { MARKETPLACE_LOG_EVENT } from "@/lib/marketplace/constants";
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
		const deps = await authDeps();
		const now = Date.now();
		await reservePasswordReset(
			deps,
			input,
			marketplaceClientAddress(request),
			now,
		);
		after(async (): Promise<void> => {
			try {
				await sendPasswordReset(deps, input, now);
			} catch (error) {
				logger.error(MARKETPLACE_LOG_EVENT.EMAIL_FAILED, { error });
			}
		});
		return accountJson({ accepted: true }, HTTP_STATUS.ACCEPTED);
	});
};
