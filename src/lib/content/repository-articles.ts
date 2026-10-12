import "server-only";

import { site } from "@/content/site";
import type { TArticle } from "@/content/types";
import { renderMarkdown } from "@/lib/markdown/render";
import { WORK_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { A, S } from "@mobily/ts-belt";
import { linkAvailableArticles } from "./article-links";
import { byNewestThenTitle } from "./article-order";
import { renderedArticleFields } from "./rendered-fields";
import { CONTENT_FOLDER, DEFAULT_ARTICLE_CATEGORY } from "./constants";
import { categorySlug, isoDay, optionalText, strings, text } from "./fields";
import {
	contentDocuments,
	documentSlug,
	editorialCover,
	existingAsset,
	type TContentDocument,
} from "./manifest";

const thumbnail = (value: unknown, category: string): string | undefined =>
	text(value) === ROUTE.BRAND_SOCIAL
		? editorialCover(category)
		: existingAsset(value) || editorialCover(category);

const thumbnailAlt = (value: unknown, category: string): string =>
	text(value) ||
	`${site.name} ${S.toLowerCase(category)} ${WORK_MESSAGE.ARTICLE_THUMBNAIL_ALT_SUFFIX}`;

const toArticle = async (
	document: TContentDocument,
	knownSlugs: ReadonlySet<string>,
): Promise<TArticle> => {
	const data = document.data;
	const rendered = await renderMarkdown(
		linkAvailableArticles(document.content, knownSlugs),
		{ siteUrl: site.url },
	);
	const category = text(data.category, DEFAULT_ARTICLE_CATEGORY);
	const published = isoDay(data.date);
	return {
		slug: documentSlug(document),
		title: text(data.title),
		excerpt: text(data.excerpt),
		category,
		categorySlug: categorySlug(category),
		tags: strings(data.tags),
		service: text(data.service),
		date: published,
		updated: isoDay(data.updated) || published,
		...renderedArticleFields(rendered),
		thumbnail: thumbnail(data.thumbnail, category),
		thumbnailAlt: thumbnailAlt(data.thumbnailAlt, category),
		metaTitle: optionalText(data.metaTitle),
		metaDescription: optionalText(data.metaDescription),
	};
};

export const loadRepositoryArticles = async (): Promise<TArticle[]> => {
	const documents = contentDocuments(CONTENT_FOLDER.ARTICLES);
	const knownSlugs = new Set<string>(A.map(documents, documentSlug));
	const articles = await Promise.all(
		A.map(
			documents,
			(document: TContentDocument): Promise<TArticle> =>
				toArticle(document, knownSlugs),
		),
	);
	return [...A.sort(articles, byNewestThenTitle)];
};
