import { ROUTE } from "@/shared/routes";
import { A, G, S } from "@mobily/ts-belt";
import {
	ARTICLE_QUERY,
	type TArticleQueryKey,
} from "../_constants/article-query";

export type TArticleQuery = Record<string, string | string[] | undefined>;

export type TArticleFilters = {
	search: string;
	category: string;
	tag: string;
	service: string;
};

const EMPTY = "";

const KEY_SEPARATOR = "-";

export const NO_ARTICLE_FILTERS: TArticleFilters = {
	search: EMPTY,
	category: EMPTY,
	tag: EMPTY,
	service: EMPTY,
};

const queryValue = (query: TArticleQuery, key: TArticleQueryKey): string => {
	const value = query[key];
	return G.isString(value) ? value : EMPTY;
};

const filterValues = (filters: TArticleFilters): readonly string[] => [
	filters.search,
	filters.category,
	filters.tag,
	filters.service,
];

export const articleFiltersFrom = (query: TArticleQuery): TArticleFilters => ({
	search: queryValue(query, ARTICLE_QUERY.SEARCH),
	category: queryValue(query, ARTICLE_QUERY.CATEGORY),
	tag: queryValue(query, ARTICLE_QUERY.TAG),
	service: queryValue(query, ARTICLE_QUERY.SERVICE),
});

export const hasActiveFilter = (filters: TArticleFilters): boolean =>
	A.some(filterValues(filters), (value: string): boolean =>
		S.isNotEmpty(S.trim(value)),
	);

export const filtersKey = (filters: TArticleFilters): string =>
	A.join(filterValues(filters), KEY_SEPARATOR);

export const articleFilterPath = (
	key: TArticleQueryKey,
	value: string,
): string => `${ROUTE.ARTICLES}?${key}=${encodeURIComponent(value)}`;
