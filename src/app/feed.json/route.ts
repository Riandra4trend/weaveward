import { getArticles } from "@/lib/content";
import { handleRoute, requestContext } from "@/lib/http";
import { jsonFeedResponse } from "@/lib/seo/feed";
import { ROUTE } from "@/shared/routes";

export const dynamic = "force-dynamic";

export const GET = async (request: Request): Promise<Response> =>
	handleRoute(
		requestContext(ROUTE.FEED_JSON, request),
		async (): Promise<Response> => jsonFeedResponse(await getArticles()),
	);
