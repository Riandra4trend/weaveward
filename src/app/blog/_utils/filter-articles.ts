import { A, pipe, S } from "@mobily/ts-belt";
import type { TArticleFilters } from "./article-query";

export type TArticleSearchable = {
	slug: string;
	title: string;
	excerpt: string;
	category: string;
	categorySlug: string;
	tags: readonly string[];
	service: string;
};

export type TCategoryOption = {
	slug: string;
	name: string;
};

const SPACE = " ";

const WHITESPACE_RUN = /\s+/g;

export const searchTerms = (search: string): readonly string[] =>
	pipe(
		search,
		S.toLowerCase,
		S.trim,
		S.replaceByRe(WHITESPACE_RUN, SPACE),
		S.split(SPACE),
		A.filter(S.isNotEmpty),
	);

const searchableText = (item: TArticleSearchable): string =>
	S.toLowerCase(
		A.join(
			[item.title, item.excerpt, item.category, A.join(item.tags, SPACE)],
			SPACE,
		),
	);

const matchesTerms = (
	item: TArticleSearchable,
	terms: readonly string[],
): boolean => {
	const text = searchableText(item);
	return A.every(terms, (term: string): boolean => S.includes(text, term));
};

const matchesCategory = (item: TArticleSearchable, category: string): boolean =>
	S.isEmpty(category) || item.categorySlug === category;

const matchesTag = (item: TArticleSearchable, tag: string): boolean =>
	S.isEmpty(tag) ||
	A.some(
		item.tags,
		(value: string): boolean => S.toLowerCase(value) === S.toLowerCase(tag),
	);

const matchesService = (item: TArticleSearchable, service: string): boolean =>
	S.isEmpty(service) || item.service === service;

export const filterArticles = <TItem extends TArticleSearchable>(
	items: readonly TItem[],
	filters: TArticleFilters,
): readonly TItem[] => {
	const terms = searchTerms(filters.search);
	return A.filter(
		items,
		(item: TItem): boolean =>
			matchesTerms(item, terms) &&
			matchesCategory(item, filters.category) &&
			matchesTag(item, filters.tag) &&
			matchesService(item, filters.service),
	);
};

const byName = (first: TCategoryOption, second: TCategoryOption): number =>
	first.name.localeCompare(second.name);

export const categoryOptions = (
	items: readonly TArticleSearchable[],
): readonly TCategoryOption[] =>
	pipe(
		items,
		A.reverse,
		A.uniqBy((item: TArticleSearchable): string => item.categorySlug),
		A.map(
			(item: TArticleSearchable): TCategoryOption => ({
				slug: item.categorySlug,
				name: item.category,
			}),
		),
		A.sort(byName),
	);
