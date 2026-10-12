import { absoluteUrl, site } from "@/content/site";
import type { TArticle } from "@/content/types";
import { byNewestThenTitle } from "@/lib/content/article-order";
import { textResponse } from "@/lib/http/text-response";
import { ARTICLE_MESSAGE } from "@/messages";
import { CONTENT_TYPE } from "@/shared/http";
import { articlePath, ROUTE } from "@/shared/routes";
import { A, pipe } from "@mobily/ts-belt";
import { siteDateTime } from "./date";

export const JSON_FEED_VERSION = "https://jsonfeed.org/version/1.1";

export const JSON_FEED_ITEM_LIMIT = 50;

export type TJsonFeedAuthor = {
	name: string;
	url: string;
};

export type TJsonFeedItem = {
	id: string;
	url: string;
	title: string;
	summary: string;
	content_html: string;
	image?: string;
	date_published?: string;
	date_modified?: string;
	tags: readonly string[];
	authors: readonly TJsonFeedAuthor[];
	language: string;
};

export type TJsonFeed = {
	version: string;
	title: string;
	home_page_url: string;
	feed_url: string;
	description: string;
	icon: string;
	language: string;
	authors: readonly TJsonFeedAuthor[];
	items: readonly TJsonFeedItem[];
};

const author = (): TJsonFeedAuthor => ({
	name: site.name,
	url: absoluteUrl(ROUTE.HOME),
});

const newestFirst = (first: TArticle, second: TArticle): number =>
	byNewestThenTitle(first, second);

const feedItem = (article: TArticle): TJsonFeedItem => {
	const url = absoluteUrl(articlePath(article.slug));
	const published = siteDateTime(article.date);
	const modified = siteDateTime(article.updated || article.date);
	return {
		id: url,
		url,
		title: article.title,
		summary: article.excerpt,
		content_html: article.html,
		...(article.thumbnail ? { image: absoluteUrl(article.thumbnail) } : {}),
		...(published ? { date_published: published } : {}),
		...(modified ? { date_modified: modified } : {}),
		tags: article.tags,
		authors: [author()],
		language: site.locale,
	};
};

export const jsonFeed = (articles: readonly TArticle[]): TJsonFeed => ({
	version: JSON_FEED_VERSION,
	title: ARTICLE_MESSAGE.RSS_TITLE,
	home_page_url: absoluteUrl(ROUTE.ARTICLES),
	feed_url: absoluteUrl(ROUTE.FEED_JSON),
	description: site.description,
	icon: absoluteUrl(ROUTE.BRAND_LOGO),
	language: site.locale,
	authors: [author()],
	items: pipe(
		articles,
		A.sort(newestFirst),
		A.take(JSON_FEED_ITEM_LIMIT),
		A.map(feedItem),
	),
});

export const jsonFeedResponse = (articles: readonly TArticle[]): Response =>
	textResponse(JSON.stringify(jsonFeed(articles)), CONTENT_TYPE.FEED_JSON);
