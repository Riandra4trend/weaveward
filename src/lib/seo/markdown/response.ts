import { absoluteUrl } from "@/content/site";
import { EAppError, ERROR_CODE, textResponse } from "@/lib/http";
import { SEO_MESSAGE } from "@/messages";
import {
	CACHE_CONTROL,
	CONTENT_TYPE,
	HTTP_HEADER,
	HTTP_STATUS,
	LINK_RELATION,
	VARY_ON,
} from "@/shared/http";
import { renderMarkdownPage, type TMarkdownDocument } from "./document";

export const canonicalLink = (path: string): string =>
	`<${absoluteUrl(path)}>; rel="${LINK_RELATION.CANONICAL}"`;

export const markdownResponse = (document: TMarkdownDocument): Response =>
	textResponse(renderMarkdownPage(document), CONTENT_TYPE.MARKDOWN, {
		[HTTP_HEADER.LINK]: canonicalLink(document.path),
		[HTTP_HEADER.VARY]: VARY_ON.ACCEPT,
		[HTTP_HEADER.CACHE_CONTROL]: CACHE_CONTROL.PUBLIC_HOUR,
	});

export const markdownNotFound = (): EAppError =>
	new EAppError({
		code: ERROR_CODE.NOT_FOUND,
		status: HTTP_STATUS.NOT_FOUND,
		message: SEO_MESSAGE.MARKDOWN.NOT_FOUND,
	});
