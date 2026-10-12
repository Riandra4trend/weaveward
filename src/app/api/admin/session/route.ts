import {
	CMS_API_ROUTE,
	cmsContext,
	cmsJson,
	cmsRoute,
	cmsSessionState,
} from "@/lib/cms";
import { HTTP_STATUS } from "@/shared/http";

export const dynamic = "force-dynamic";

export const GET = async (request: Request): Promise<Response> => {
	const context = cmsContext(CMS_API_ROUTE.SESSION, request);
	return cmsRoute(
		context,
		async (): Promise<Response> =>
			cmsJson(await cmsSessionState(request), HTTP_STATUS.OK, context),
	);
};
