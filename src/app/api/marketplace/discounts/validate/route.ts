import "server-only";
import {
	handleRoute,
	jsonResponse,
	readJsonBody,
	requestContext,
} from "@/lib/http";
import { parseMarketplaceInput } from "@/lib/marketplace/checkout/parse-input";
import { quoteWithDiscount } from "@/lib/marketplace/checkout/quote";
import { requireCheckoutRateLimit } from "@/lib/marketplace/checkout/rate-limit";
import { requireMarketplaceOrigin } from "@/lib/marketplace/checkout/request-guard";
import {
	CHECKOUT_LIMIT,
	discountCheckSchema,
} from "@/lib/marketplace/checkout/schema";
import {
	MARKETPLACE_RATE_BUCKET,
	MARKETPLACE_RATE_LIMIT,
} from "@/lib/marketplace/constants";
import { marketplaceDatabase } from "@/lib/marketplace/database";
import { HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";

export const dynamic = "force-dynamic";

export const POST = async (request: Request): Promise<Response> => {
	const context = requestContext(
		MARKETPLACE_API_ROUTE.DISCOUNT_VALIDATE,
		request,
	);
	return handleRoute(context, async (): Promise<Response> => {
		requireMarketplaceOrigin(request);
		const now = Date.now();
		const input = parseMarketplaceInput(
			discountCheckSchema,
			await readJsonBody(request, CHECKOUT_LIMIT.BODY_BYTES),
		);
		const db = await marketplaceDatabase();
		await requireCheckoutRateLimit(
			db,
			request,
			MARKETPLACE_RATE_BUCKET.DISCOUNT,
			MARKETPLACE_RATE_LIMIT.DISCOUNT,
			now,
		);
		return jsonResponse(
			await quoteWithDiscount(db, input, now),
			HTTP_STATUS.OK,
		);
	});
};
