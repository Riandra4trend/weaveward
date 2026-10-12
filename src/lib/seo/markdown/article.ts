import { absoluteUrl } from "@/content/site";
import type { TArticleSummary } from "@/content/types";
import { ARTICLE_MESSAGE, SEO_MESSAGE } from "@/messages";
import { articlePath, ROUTE } from "@/shared/routes";
import { A, S } from "@mobily/ts-belt";
import type { TMarkdownDocument } from "./document";
import {
	blocks,
	bulletList,
	commaList,
	heading,
	inline,
	linkWithNote,
	normalizeNewlines,
} from "./format";
import { SECTION_LEVEL } from "./sections";

export const articleMarkdown = (
	article: TArticleSummary,
	markdown: string,
): TMarkdownDocument => ({
	path: articlePath(article.slug),
	title: article.title,
	summary: article.excerpt,
	lead: [],
	facts: [
		{ label: SEO_MESSAGE.MARKDOWN.FACT_PUBLISHED, value: article.date },
		{ label: SEO_MESSAGE.MARKDOWN.FACT_UPDATED, value: article.updated },
		{ label: SEO_MESSAGE.MARKDOWN.FACT_CATEGORY, value: article.category },
		{ label: SEO_MESSAGE.MARKDOWN.FACT_TAGS, value: commaList(article.tags) },
		{ label: SEO_MESSAGE.MARKDOWN.FACT_AUTHOR, value: ARTICLE_MESSAGE.AUTHOR },
	],
	body: S.trim(normalizeNewlines(markdown)),
});

export const articleEntry = (article: TArticleSummary): string =>
	linkWithNote(
		article.title,
		absoluteUrl(articlePath(article.slug)),
		SEO_MESSAGE.MARKDOWN.DATED_NOTE(article.date, article.excerpt),
	);

export const articleIndexMarkdown = (
	articles: readonly TArticleSummary[],
): TMarkdownDocument => ({
	path: ROUTE.ARTICLES,
	title: ARTICLE_MESSAGE.LISTING_TITLE,
	summary: ARTICLE_MESSAGE.LISTING_DESCRIPTION,
	lead: [inline(ARTICLE_MESSAGE.HERO_INTRO)],
	facts: [
		{ label: SEO_MESSAGE.MARKDOWN.FACT_RSS, value: absoluteUrl(ROUTE.RSS) },
		{
			label: SEO_MESSAGE.MARKDOWN.FACT_JSON_FEED,
			value: absoluteUrl(ROUTE.FEED_JSON),
		},
	],
	body: blocks([
		heading(SECTION_LEVEL, SEO_MESSAGE.MARKDOWN.HEADING_ARTICLES),
		bulletList(A.map(articles, articleEntry)),
	]),
});
