import {
	CMS_API_ROUTE,
	CMS_BODY_BYTES,
	cmsContext,
	cmsJson,
	cmsRoute,
	previewCmsMarkdown,
	requireCmsAuth,
	requireCmsOrigin,
} from "@/lib/cms";
import { readJsonBody } from "@/lib/http";
import { HTTP_STATUS } from "@/shared/http";

export const POST = async (request: Request): Promise<Response> => {
	const context = cmsContext(CMS_API_ROUTE.PREVIEW, request);
	return cmsRoute(context, async (): Promise<Response> => {
		requireCmsOrigin(request);
		await requireCmsAuth(request, context);
		const preview = await previewCmsMarkdown(
			await readJsonBody(request, CMS_BODY_BYTES),
		);
		return cmsJson(preview, HTTP_STATUS.OK, context);
	});
};
