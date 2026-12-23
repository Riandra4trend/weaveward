import "server-only";
import { marketplaceSiteOrigin } from "../site-url";
import type { TEmailContent } from "../types";
import type { TEmailDocument } from "./blocks";
import { renderEmailHtml } from "./html";
import { renderEmailText } from "./text";

export const renderEmail = (document: TEmailDocument): TEmailContent => {
	const origin = marketplaceSiteOrigin();
	return {
		subject: document.subject,
		html: renderEmailHtml(document, origin),
		text: renderEmailText(document, origin),
	};
};
