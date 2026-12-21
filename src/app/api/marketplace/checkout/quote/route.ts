import "server-only";
import {
	handleRoute,
	jsonResponse,
	readJsonBody,
	requestContext,
} from "@/lib/http";
import { parseMarketplaceInput } from "@/lib/marketplace/checkout/parse-input";
import { quoteCart } from "@/lib/marketplace/checkout/quote";
import { requireMarketplaceOrigin } from "@/lib/marketplace/checkout/request-guard";
import {
	CHECKOUT_LIMIT,
	quoteInputSchema,
} from "@/lib/marketplace/checkout/schema";
import { marketplaceDatabase } from "@/lib/marketplace/database";
import { HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";

export const dynamic = "force-dynamic";

export const POST = async (request: Request): Promise<Response> => {
	const context = requestContext(MARKETPLACE_API_ROUTE.QUOTE, request);
	return handleRoute(context, async (): Promise<Response> => {
		requireMarketplaceOrigin(request);
		const input = parseMarketplaceInput(
			quoteInputSchema,
			await readJsonBody(request, CHECKOUT_LIMIT.BODY_BYTES),
		);
		const quote = await quoteCart(
			await marketplaceDatabase(),
			input,
			Date.now(),
		);
		return jsonResponse(quote, HTTP_STATUS.OK);
	});
};
