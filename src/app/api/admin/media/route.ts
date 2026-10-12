import {
	CMS_API_ROUTE,
	cmsContext,
	cmsJson,
	cmsRoute,
	requireCmsAuth,
	requireCmsOrigin,
	uploadCmsMedia,
} from "@/lib/cms";
import { HTTP_STATUS } from "@/shared/http";

export const POST = async (request: Request): Promise<Response> => {
	const context = cmsContext(CMS_API_ROUTE.MEDIA, request);
	return cmsRoute(context, async (): Promise<Response> => {
		requireCmsOrigin(request);
		await requireCmsAuth(request, context);
		const upload = await uploadCmsMedia(request, context);
		return cmsJson(upload, HTTP_STATUS.CREATED, context);
	});
};
