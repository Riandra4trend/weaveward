import type { TArticle } from "@/content/types";
import { articleCategoryPath } from "@/shared/routes";
import { A, O, pipe, S } from "@mobily/ts-belt";
import { RELATED_ARTICLE_LIMIT } from "../_constants/article-paging";
import {
	hasActiveFilter,
	NO_ARTICLE_FILTERS,
	type TArticleFilters,
} from "./article-query";

const NON_ALPHANUMERIC_RUN = /[^a-z0-9]+/g;

const EDGE_HYPHEN = /^-|-$/g;

const HYPHEN = "-";

const EMPTY = "";

const newestFirst = (first: TArticle, second: TArticle): number =>
	second.date.localeCompare(first.date) ||
	first.title.localeCompare(second.title);

export const latestArticle = (
	articles: readonly TArticle[],
): TArticle | undefined => O.toUndefined(A.head(A.sort(articles, newestFirst)));

export const relatedArticles = (
	articles: readonly TArticle[],
	article: TArticle,
): readonly TArticle[] => {
	const sameCategory = (item: TArticle): number =>
		Number(item.categorySlug === article.categorySlug);
	const sameService = (item: TArticle): number =>
		Number(item.service === article.service);
	return pipe(
		articles,
		A.filter((item: TArticle): boolean => item.slug !== article.slug),
		A.sort(
			(first: TArticle, second: TArticle): number =>
				sameCategory(second) - sameCategory(first) ||
				sameService(second) - sameService(first),
		),
		A.take(RELATED_ARTICLE_LIMIT),
	);
};

export const tagSlug = (value: string): string =>
	pipe(
		value,
		S.toLowerCase,
		S.replaceByRe(NON_ALPHANUMERIC_RUN, HYPHEN),
		S.replaceByRe(EDGE_HYPHEN, EMPTY),
	);

export const matchingTag = (
	articles: readonly TArticle[],
	tag: string,
): string | undefined => {
	const requested = S.toLowerCase(tag);
	const tags = A.flat(
		A.map(articles, (article: TArticle): readonly string[] => article.tags),
	);
	return O.toUndefined(
		A.find(
			tags,
			(value: string): boolean =>
				tagSlug(value) === tag || S.toLowerCase(value) === requested,
		),
	);
};

export const hasCategory = (
	articles: readonly TArticle[],
	categorySlug: string,
): boolean =>
	A.some(
		articles,
		(article: TArticle): boolean => article.categorySlug === categorySlug,
	);

export const categoryHubPath = (
	articles: readonly TArticle[],
	filters: TArticleFilters,
): string | undefined => {
	const onlyCategory = !hasActiveFilter({
		...filters,
		category: NO_ARTICLE_FILTERS.category,
	});
	return onlyCategory && hasCategory(articles, filters.category)
		? articleCategoryPath(filters.category)
		: undefined;
};
