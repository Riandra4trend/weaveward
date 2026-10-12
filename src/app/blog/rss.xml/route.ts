import { getArticleSummaries } from "@/lib/content";
import { handleRoute, requestContext } from "@/lib/http";
import { ROUTE } from "@/shared/routes";
import { rssResponse } from "../_utils/rss-feed";

export const GET = async (request: Request): Promise<Response> =>
	handleRoute(
		requestContext(ROUTE.RSS, request),
		async (): Promise<Response> => rssResponse(await getArticleSummaries()),
	);
