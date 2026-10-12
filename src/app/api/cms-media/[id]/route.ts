import {
	CMS_API_ROUTE,
	cmsContext,
	cmsMediaResponse,
	cmsNotFound,
	cmsRequestCookie,
	cmsRoute,
	getCmsMedia,
	verifyCmsSession,
} from "@/lib/cms";
import { CMS_MESSAGE } from "@/messages";

type TMediaSegment = {
	params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export const GET = async (
	request: Request,
	segment: TMediaSegment,
): Promise<Response> => {
	const context = cmsContext(CMS_API_ROUTE.PUBLIC_MEDIA, request);
	return cmsRoute(context, async (): Promise<Response> => {
		const authenticated = Boolean(
			await verifyCmsSession(cmsRequestCookie(request)),
		);
		const media = await getCmsMedia((await segment.params).id, authenticated);
		if (!media) {
			throw cmsNotFound(CMS_MESSAGE.ERROR.IMAGE_NOT_FOUND);
		}
		return cmsMediaResponse(media, authenticated);
	});
};
