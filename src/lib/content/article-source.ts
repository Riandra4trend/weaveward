import "server-only";

import type { TArticle, TArticleSummary } from "@/content/types";
import { listCmsOverrides, type TCmsArticle } from "@/lib/cms";
import { A, O } from "@mobily/ts-belt";
import {
	cmsArticleSummary,
	publishedCmsEntries,
	replacedSourceSlugs,
} from "./cms-articles";
import { CONTENT_FOLDER } from "./constants";
import {
	contentDocuments,
	documentSlug,
	type TContentDocument,
} from "./manifest";
import { PRERENDERED_ARTICLES } from "./prerendered";

export type TArticleSource = {
	article: TArticleSummary;
	markdown: string;
};

const repositoryDocument = (slug: string): TContentDocument | undefined =>
	O.toUndefined(
		A.find(
			contentDocuments(CONTENT_FOLDER.ARTICLES),
			(document: TContentDocument): boolean => documentSlug(document) === slug,
		),
	);

const repositorySource = (article: TArticle): TArticleSource | undefined => {
	const document = repositoryDocument(article.slug);
	return document === undefined
		? undefined
		: { article, markdown: document.content };
};

export const repositoryArticleSources = (): readonly TArticleSource[] =>
	A.filterMap(PRERENDERED_ARTICLES, repositorySource);

export const getArticleSource = async (
	slug: string,
): Promise<TArticleSource | undefined> => {
	const overrides = await listCmsOverrides();
	const published = O.toUndefined(
		A.find(
			publishedCmsEntries(overrides),
			(article: TCmsArticle): boolean => article.slug === slug,
		),
	);
	if (published) {
		return {
			article: cmsArticleSummary(published),
			markdown: published.bodyMarkdown,
		};
	}
	if (replacedSourceSlugs(overrides).has(slug)) {
		return undefined;
	}
	const original = O.toUndefined(
		A.find(
			PRERENDERED_ARTICLES,
			(article: TArticle): boolean => article.slug === slug,
		),
	);
	return original ? repositorySource(original) : undefined;
};
