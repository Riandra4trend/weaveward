import { PRERENDERED_ARTICLES, PRERENDERED_CASE_STUDIES } from "@/lib/content";
import { textResponse } from "@/lib/http";
import { llmsText } from "@/lib/seo/llms";
import { CACHE_CONTROL, CONTENT_TYPE, HTTP_HEADER } from "@/shared/http";

export const dynamic = "force-static";

export const GET = (): Response =>
	textResponse(
		llmsText(PRERENDERED_ARTICLES, PRERENDERED_CASE_STUDIES),
		CONTENT_TYPE.PLAIN_TEXT,
		{ [HTTP_HEADER.CACHE_CONTROL]: CACHE_CONTROL.PUBLIC_HOUR },
	);
