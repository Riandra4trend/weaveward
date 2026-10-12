import { SEO_LLMS_MESSAGE } from "./llms";
import { SEO_MARKDOWN_MESSAGE } from "./markdown";

export const SEO_MESSAGE = {
	LLMS: SEO_LLMS_MESSAGE,
	MARKDOWN: SEO_MARKDOWN_MESSAGE,
	JSON_FEED_TITLE: "Weaveward Articles (JSON Feed)",
} as const;
