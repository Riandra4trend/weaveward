import {
	CMS_API_ROUTE,
	CMS_BODY_BYTES,
	cmsContext,
	cmsJson,
	cmsRoute,
	listCmsArticles,
	requireCmsAuth,
	requireCmsOrigin,
	saveCmsArticle,
	type TCmsArticleBody,
	type TCmsArticlesBody,
} from "@/lib/cms";
import { readJsonBody } from "@/lib/http";
import { HTTP_STATUS } from "@/shared/http";

export const dynamic = "force-dynamic";

export const GET = async (request: Request): Promise<Response> => {
	const context = cmsContext(CMS_API_ROUTE.ARTICLES, request);
	return cmsRoute(context, async (): Promise<Response> => {
		await requireCmsAuth(request, context);
		const body: TCmsArticlesBody = { articles: await listCmsArticles() };
		return cmsJson(body, HTTP_STATUS.OK, context);
	});
};

export const POST = async (request: Request): Promise<Response> => {
	const context = cmsContext(CMS_API_ROUTE.ARTICLES, request);
	return cmsRoute(context, async (): Promise<Response> => {
		requireCmsOrigin(request);
		await requireCmsAuth(request, context);
		const input = await readJsonBody(request, CMS_BODY_BYTES);
		const body: TCmsArticleBody = {
			article: await saveCmsArticle(input, undefined, context),
		};
		return cmsJson(body, HTTP_STATUS.CREATED, context);
	});
};
