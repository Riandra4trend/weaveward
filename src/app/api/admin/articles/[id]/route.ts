import {
	CMS_API_ROUTE,
	CMS_BODY_BYTES,
	CMS_SMALL_BODY_BYTES,
	cmsContext,
	cmsJson,
	cmsNotFound,
	cmsRoute,
	deleteCmsArticle,
	getCmsArticle,
	parseCmsVersion,
	requireCmsAuth,
	requireCmsOrigin,
	saveCmsArticle,
	type TCmsArticleBody,
} from "@/lib/cms";
import { readJsonBody } from "@/lib/http";
import { CMS_MESSAGE } from "@/messages";
import { HTTP_STATUS } from "@/shared/http";

type TArticleSegment = {
	params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export const GET = async (
	request: Request,
	segment: TArticleSegment,
): Promise<Response> => {
	const context = cmsContext(CMS_API_ROUTE.ARTICLE, request);
	return cmsRoute(context, async (): Promise<Response> => {
		await requireCmsAuth(request, context);
		const article = await getCmsArticle((await segment.params).id);
		if (!article) {
			throw cmsNotFound(CMS_MESSAGE.ERROR.ARTICLE_NOT_FOUND);
		}
		const body: TCmsArticleBody = { article };
		return cmsJson(body, HTTP_STATUS.OK, context);
	});
};

export const PUT = async (
	request: Request,
	segment: TArticleSegment,
): Promise<Response> => {
	const context = cmsContext(CMS_API_ROUTE.ARTICLE, request);
	return cmsRoute(context, async (): Promise<Response> => {
		requireCmsOrigin(request);
		await requireCmsAuth(request, context);
		const input = await readJsonBody(request, CMS_BODY_BYTES);
		const id = (await segment.params).id;
		const body: TCmsArticleBody = {
			article: await saveCmsArticle(input, id, context),
		};
		return cmsJson(body, HTTP_STATUS.OK, context);
	});
};

export const DELETE = async (
	request: Request,
	segment: TArticleSegment,
): Promise<Response> => {
	const context = cmsContext(CMS_API_ROUTE.ARTICLE, request);
	return cmsRoute(context, async (): Promise<Response> => {
		requireCmsOrigin(request);
		await requireCmsAuth(request, context);
		const version = parseCmsVersion(
			await readJsonBody(request, CMS_SMALL_BODY_BYTES),
		);
		await deleteCmsArticle((await segment.params).id, version, context);
		return cmsJson({ deleted: true }, HTTP_STATUS.OK, context);
	});
};
