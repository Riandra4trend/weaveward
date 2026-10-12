import { absoluteUrl, site } from "@/content/site";
import type { TArticleSummary } from "@/content/types";
import { ARTICLE_MESSAGE } from "@/messages";
import { CONTENT_TYPE, HTTP_HEADER } from "@/shared/http";
import { articlePath, ROUTE } from "@/shared/routes";
import { A, pipe } from "@mobily/ts-belt";

const XML_SPECIAL_CHARACTER = /[<>&"']/g;

const XML_ENTITY: Readonly<Record<string, string>> = {
	"<": "&lt;",
	">": "&gt;",
	"&": "&amp;",
	'"': "&quot;",
	"'": "&apos;",
};

const EMPTY = "";

export const escapeXml = (value: string): string =>
	value.replace(
		XML_SPECIAL_CHARACTER,
		(character: string): string => XML_ENTITY[character] ?? character,
	);

const rssItem = (article: TArticleSummary): string => {
	const url = escapeXml(absoluteUrl(articlePath(article.slug)));
	return `<item><title>${escapeXml(article.title)}</title><link>${url}</link><guid>${url}</guid><description>${escapeXml(article.excerpt)}</description><pubDate>${new Date(article.date).toUTCString()}</pubDate></item>`;
};

export const rssFeed = (articles: readonly TArticleSummary[]): string => {
	const items = pipe(articles, A.map(rssItem), A.join(EMPTY));
	return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(ARTICLE_MESSAGE.RSS_TITLE)}</title><link>${escapeXml(absoluteUrl(ROUTE.ARTICLES))}</link><description>${escapeXml(site.description)}</description><language>${site.locale}</language>${items}</channel></rss>`;
};

export const rssResponse = (articles: readonly TArticleSummary[]): Response =>
	new Response(rssFeed(articles), {
		headers: { [HTTP_HEADER.CONTENT_TYPE]: CONTENT_TYPE.RSS },
	});
