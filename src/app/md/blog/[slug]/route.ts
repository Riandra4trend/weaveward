import { getArticleSource } from "@/lib/content";
import { handleRoute, requestContext } from "@/lib/http";
import { articleMarkdown } from "@/lib/seo/markdown/article";
import {
	markdownNotFound,
	markdownResponse,
} from "@/lib/seo/markdown/response";
import { ROUTE } from "@/shared/routes";

type TArticleTwinParams = {
	slug: string;
};

type TArticleTwinSegment = {
	params: Promise<TArticleTwinParams>;
};

export const dynamic = "force-dynamic";

export const GET = async (
	request: Request,
	segment: TArticleTwinSegment,
): Promise<Response> =>
	handleRoute(
		requestContext(ROUTE.MARKDOWN, request),
		async (): Promise<Response> => {
			const source = await getArticleSource((await segment.params).slug);
			if (!source) {
				throw markdownNotFound();
			}
			return markdownResponse(articleMarkdown(source.article, source.markdown));
		},
	);
