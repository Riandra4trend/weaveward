import {
	CMS_API_ROUTE,
	CMS_HEADER,
	cmsContext,
	cmsExpiredCookie,
	cmsJson,
	cmsRoute,
	logoutCms,
	requireCmsOrigin,
} from "@/lib/cms";
import { HTTP_STATUS } from "@/shared/http";

export const POST = async (request: Request): Promise<Response> => {
	const context = cmsContext(CMS_API_ROUTE.LOGOUT, request);
	return cmsRoute(context, async (): Promise<Response> => {
		requireCmsOrigin(request);
		await logoutCms(request, context);
		return cmsJson({ authenticated: false }, HTTP_STATUS.OK, context, {
			[CMS_HEADER.SET_COOKIE]: cmsExpiredCookie(),
		});
	});
};
