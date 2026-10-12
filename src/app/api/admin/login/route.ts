import {
	CMS_API_ROUTE,
	CMS_HEADER,
	CMS_SMALL_BODY_BYTES,
	cmsContext,
	cmsJson,
	cmsRoute,
	cmsSessionCookie,
	loginCms,
	parseCmsPassword,
	requireCmsOrigin,
} from "@/lib/cms";
import { readJsonBody } from "@/lib/http";
import { HTTP_STATUS } from "@/shared/http";

export const POST = async (request: Request): Promise<Response> => {
	const context = cmsContext(CMS_API_ROUTE.LOGIN, request);
	return cmsRoute(context, async (): Promise<Response> => {
		requireCmsOrigin(request);
		const password = parseCmsPassword(
			await readJsonBody(request, CMS_SMALL_BODY_BYTES),
		);
		const session = await loginCms(request, password, context);
		return cmsJson(
			{ authenticated: true, expiresAt: session.expiresAt },
			HTTP_STATUS.OK,
			context,
			{ [CMS_HEADER.SET_COOKIE]: cmsSessionCookie(session.token) },
		);
	});
};
