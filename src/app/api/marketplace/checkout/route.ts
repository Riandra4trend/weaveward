import "server-only";
import {
	handleRoute,
	jsonResponse,
	readJsonBody,
	requestContext,
} from "@/lib/http";
import { optionalCustomerSession } from "@/lib/marketplace/auth/current-customer";
import { parseMarketplaceInput } from "@/lib/marketplace/checkout/parse-input";
import { requireCheckoutRateLimit } from "@/lib/marketplace/checkout/rate-limit";
import { requireMarketplaceOrigin } from "@/lib/marketplace/checkout/request-guard";
import { marketplaceCheckoutContext } from "@/lib/marketplace/checkout/runtime";
import {
	CHECKOUT_LIMIT,
	checkoutInputSchema,
} from "@/lib/marketplace/checkout/schema";
import { startCheckout } from "@/lib/marketplace/checkout/start-checkout";
import {
	MARKETPLACE_RATE_BUCKET,
	MARKETPLACE_RATE_LIMIT,
} from "@/lib/marketplace/constants";
import { HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";

export const dynamic = "force-dynamic";

export const POST = async (request: Request): Promise<Response> => {
	const context = requestContext(MARKETPLACE_API_ROUTE.CHECKOUT, request);
	return handleRoute(context, async (): Promise<Response> => {
		requireMarketplaceOrigin(request);
		const now = Date.now();
		const input = parseMarketplaceInput(
			checkoutInputSchema,
			await readJsonBody(request, CHECKOUT_LIMIT.BODY_BYTES),
		);
		const checkout = await marketplaceCheckoutContext(request, now);
		await requireCheckoutRateLimit(
			checkout.db,
			request,
			MARKETPLACE_RATE_BUCKET.CHECKOUT,
			MARKETPLACE_RATE_LIMIT.CHECKOUT,
			now,
		);
		const session = await optionalCustomerSession(request);
		const result = await startCheckout(checkout, input, {
			customerId: session?.customer.id ?? null,
			email: session?.customer.email ?? null,
		});
		return jsonResponse(result, HTTP_STATUS.CREATED);
	});
};
