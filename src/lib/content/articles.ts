import "server-only";

import type { TArticle, TArticleSummary } from "@/content/types";
import { listCmsOverrides, type TCmsOverride } from "@/lib/cms";
import { A, O } from "@mobily/ts-belt";
import { byNewestThenTitle } from "./article-order";
import {
	cmsArticleSummary,
	publishedCmsArticles,
	publishedCmsEntries,
	replacedSourceSlugs,
} from "./cms-articles";
import { PRERENDERED_ARTICLES } from "./prerendered";

const keptOriginals = (
	overrides: readonly TCmsOverride[],
): readonly TArticle[] => {
	const replaced = replacedSourceSlugs(overrides);
	return A.filter(
		PRERENDERED_ARTICLES,
		(article: TArticle): boolean => !replaced.has(article.slug),
	);
};

export const getArticles = async (): Promise<TArticle[]> => {
	const overrides = await listCmsOverrides();
	if (A.isEmpty(overrides)) {
		return [...PRERENDERED_ARTICLES];
	}
	const published = await publishedCmsArticles(overrides);
	return [
		...A.sort([...keptOriginals(overrides), ...published], byNewestThenTitle),
	];
};

export const getArticleSummaries = async (): Promise<
	readonly TArticleSummary[]
> => {
	const overrides = await listCmsOverrides();
	if (A.isEmpty(overrides)) {
		return PRERENDERED_ARTICLES;
	}
	const published = A.map(publishedCmsEntries(overrides), cmsArticleSummary);
	return A.sort(
		[...keptOriginals(overrides), ...published],
		byNewestThenTitle,
	);
};

export const getArticle = async (slug: string): Promise<TArticle | undefined> =>
	O.toUndefined(
		A.find(
			await getArticles(),
			(article: TArticle): boolean => article.slug === slug,
		),
	);
