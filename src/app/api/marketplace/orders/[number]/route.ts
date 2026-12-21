import "server-only";
import { handleRoute, jsonResponse, requestContext } from "@/lib/http";
import {
	readViewableOrder,
	requestOrderViewer,
} from "@/lib/marketplace/checkout/runtime";
import { marketplaceDatabase } from "@/lib/marketplace/database";
import { HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";

type TOrderSegment = {
	params: Promise<{ number: string }>;
};

export const dynamic = "force-dynamic";

export const GET = async (
	request: Request,
	segment: TOrderSegment,
): Promise<Response> => {
	const context = requestContext(MARKETPLACE_API_ROUTE.ORDER, request);
	return handleRoute(context, async (): Promise<Response> => {
		const order = await readViewableOrder(
			await marketplaceDatabase(),
			(await segment.params).number,
			await requestOrderViewer(request),
			Date.now(),
		);
		return jsonResponse({ order }, HTTP_STATUS.OK);
	});
};
