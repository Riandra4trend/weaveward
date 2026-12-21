import { A, D, O, pipe } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import {
	CATALOG_FILTER_CATEGORIES,
	CATALOG_FILTER_OPTIONS,
	CATALOG_FILTER_SOURCES,
	CATALOG_SORT,
	type TCatalogFilter,
	type TCatalogSort,
} from "../constants";
import type { TCatalogQuery } from "../schema/product";
import {
	joinFragments,
	purchasable,
	SQL_AND,
	SQL_OR,
	type TSqlFragment,
} from "./catalog-fragments";
import { containsPattern, LIKE_ESCAPE_CLAUSE, placeholders } from "./shared";

export { PRICED_PRODUCTS } from "./catalog-fragments";

const SEARCH_COLUMNS = [
	"name",
	"tagline",
	"description",
	"tags_json",
	"stack_json",
] as const;

const inList = (column: string, values: readonly string[]): TSqlFragment => ({
	sql: `${column} IN (${placeholders(A.length(values))})`,
	values: [...values],
});

const filterValues = <T>(
	filters: readonly TCatalogFilter[],
	lookup: Readonly<Partial<Record<TCatalogFilter, T>>>,
): readonly T[] =>
	A.filterMap(filters, (filter: TCatalogFilter): T | undefined =>
		O.toUndefined(D.get(lookup, filter)),
	);

const searchFragment = (term: string): TSqlFragment => ({
	sql: `(${A.join(
		A.map(
			SEARCH_COLUMNS,
			(column: string): string => `${column} LIKE ? ${LIKE_ESCAPE_CLAUSE}`,
		),
		SQL_OR,
	)})`,
	values: [...A.make(A.length(SEARCH_COLUMNS), containsPattern(term))],
});

const optional = (
	condition: boolean,
	build: () => TSqlFragment,
): readonly TSqlFragment[] => (condition ? [build()] : []);

export const catalogWhere = (query: TCatalogQuery): TSqlFragment => {
	const categories = pipe(
		filterValues(query.filters, CATALOG_FILTER_CATEGORIES),
		A.flat,
		A.uniq,
	);
	const sources = A.uniq(filterValues(query.filters, CATALOG_FILTER_SOURCES));
	const options = A.uniq(filterValues(query.filters, CATALOG_FILTER_OPTIONS));
	return joinFragments(
		[
			inList("status", query.statuses),
			...optional(
				query.query !== "",
				(): TSqlFragment => searchFragment(query.query),
			),
			...optional(
				query.categorySlug !== undefined,
				(): TSqlFragment => ({
					sql: "category_slug = ?",
					values: [query.categorySlug ?? null],
				}),
			),
			...optional(
				!A.isEmpty(categories),
				(): TSqlFragment => inList("category_slug", categories),
			),
			...optional(
				!A.isEmpty(sources),
				(): TSqlFragment => inList("source", sources),
			),
			...optional(!A.isEmpty(options), (): TSqlFragment => {
				const fragment = joinFragments(A.map(options, purchasable), SQL_OR);
				return { sql: `(${fragment.sql})`, values: fragment.values };
			}),
			...optional(
				query.minPriceIdr !== undefined,
				(): TSqlFragment => ({
					sql: "from_price_idr >= ?",
					values: [query.minPriceIdr ?? 0],
				}),
			),
			...optional(
				query.maxPriceIdr !== undefined,
				(): TSqlFragment => ({
					sql: "from_price_idr <= ?",
					values: [query.maxPriceIdr ?? 0],
				}),
			),
		],
		SQL_AND,
	);
};

export const catalogOrder = (sort: TCatalogSort): string =>
	match(sort)
		.with(
			CATALOG_SORT.FEATURED,
			(): string => "featured DESC, sort_order, popularity DESC, slug",
		)
		.with(
			CATALOG_SORT.POPULAR,
			(): string => "popularity DESC, sort_order, slug",
		)
		.with(
			CATALOG_SORT.NEWEST,
			(): string => "COALESCE(published_at, created_at) DESC, slug",
		)
		.with(
			CATALOG_SORT.PRICE_ASC,
			(): string => "from_price_idr IS NULL, from_price_idr, slug",
		)
		.with(
			CATALOG_SORT.PRICE_DESC,
			(): string => "from_price_idr IS NULL, from_price_idr DESC, slug",
		)
		.exhaustive();
