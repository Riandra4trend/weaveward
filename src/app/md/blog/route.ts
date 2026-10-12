import { getArticleSummaries } from "@/lib/content";
import { handleRoute, requestContext } from "@/lib/http";
import { articleIndexMarkdown } from "@/lib/seo/markdown/article";
import { markdownResponse } from "@/lib/seo/markdown/response";
import { ROUTE } from "@/shared/routes";

export const dynamic = "force-dynamic";

export const GET = async (request: Request): Promise<Response> =>
	handleRoute(
		requestContext(ROUTE.MARKDOWN, request),
		async (): Promise<Response> =>
			markdownResponse(articleIndexMarkdown(await getArticleSummaries())),
	);
