import "server-only";
import { handleRoute, jsonResponse, requestContext } from "@/lib/http";
import { requireCheckoutRateLimit } from "@/lib/marketplace/checkout/rate-limit";
import { requireMarketplaceOrigin } from "@/lib/marketplace/checkout/request-guard";
import { requestOrderViewer } from "@/lib/marketplace/checkout/runtime";
import { syncViewableOrder } from "@/lib/marketplace/checkout/sync-order";
import {
	MARKETPLACE_RATE_BUCKET,
	MARKETPLACE_RATE_LIMIT,
} from "@/lib/marketplace/constants";
import { marketplaceDatabase } from "@/lib/marketplace/database";
import { HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";

type TOrderSegment = {
	params: Promise<{ number: string }>;
};

export const dynamic = "force-dynamic";

export const POST = async (
	request: Request,
	segment: TOrderSegment,
): Promise<Response> => {
	const context = requestContext(MARKETPLACE_API_ROUTE.ORDER_SYNC, request);
	return handleRoute(context, async (): Promise<Response> => {
		requireMarketplaceOrigin(request);
		const now = Date.now();
		await requireCheckoutRateLimit(
			await marketplaceDatabase(),
			request,
			MARKETPLACE_RATE_BUCKET.ORDER_SYNC,
			MARKETPLACE_RATE_LIMIT.ORDER_SYNC,
			now,
		);
		const result = await syncViewableOrder(
			(await segment.params).number,
			await requestOrderViewer(request),
			now,
		);
		return jsonResponse(result, HTTP_STATUS.OK);
	});
};
