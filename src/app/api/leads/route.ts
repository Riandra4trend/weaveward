import "server-only";
import { handleRoute, jsonResponse, requestContext } from "@/lib/http";
import { LEAD_LOG_EVENT } from "@/lib/leads/log-event";
import { submitLead } from "@/lib/leads/submit-lead";
import { logger } from "@/lib/logger";
import { HTTP_HEADER, HTTP_STATUS } from "@/shared/http";
import { ROUTE } from "@/shared/routes";

export const POST = async (request: Request): Promise<Response> => {
	const context = requestContext(ROUTE.API_LEADS, request);
	return handleRoute(context, async (): Promise<Response> => {
		logger.info(LEAD_LOG_EVENT.RECEIVED, {
			route: context.route,
			requestId: context.requestId,
		});
		const receipt = await submitLead(request, context.requestId);
		return jsonResponse(receipt, HTTP_STATUS.CREATED, {
			[HTTP_HEADER.REQUEST_ID]: context.requestId,
		});
	});
};
