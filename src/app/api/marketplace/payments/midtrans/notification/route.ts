import "server-only";
import {
	handleRoute,
	jsonResponse,
	readJsonBody,
	requestContext,
} from "@/lib/http";
import { marketplacePaymentContext } from "@/lib/marketplace/checkout/runtime";
import { CHECKOUT_LIMIT } from "@/lib/marketplace/checkout/schema";
import { handleMidtransNotification } from "@/lib/marketplace/payments/notification";
import { HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";

export const dynamic = "force-dynamic";

export const POST = async (request: Request): Promise<Response> => {
	const context = requestContext(
		MARKETPLACE_API_ROUTE.PAYMENT_NOTIFICATION,
		request,
	);
	return handleRoute(context, async (): Promise<Response> => {
		const body = await readJsonBody(request, CHECKOUT_LIMIT.BODY_BYTES);
		const result = await handleMidtransNotification(
			await marketplacePaymentContext(Date.now()),
			body,
		);
		return jsonResponse({ outcome: result.outcome }, HTTP_STATUS.OK);
	});
};
