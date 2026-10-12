import { caseStudySources, repositoryArticleSources } from "@/lib/content";
import { textResponse } from "@/lib/http";
import { llmsFullText } from "@/lib/seo/llms-full";
import { CACHE_CONTROL, CONTENT_TYPE, HTTP_HEADER } from "@/shared/http";

export const dynamic = "force-static";

export const GET = (): Response =>
	textResponse(
		llmsFullText({
			studies: caseStudySources(),
			articles: repositoryArticleSources(),
		}),
		CONTENT_TYPE.PLAIN_TEXT,
		{ [HTTP_HEADER.CACHE_CONTROL]: CACHE_CONTROL.PUBLIC_HOUR },
	);
