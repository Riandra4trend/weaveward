import { A, pipe, S } from "@mobily/ts-belt";
import {
	MARKETPLACE_CATALOG_PARAM,
	marketplaceCatalogPath,
	type TMarketplaceCatalogParams,
} from "@/shared/marketplace-routes";
import {
	CATALOG_FILTERS,
	CATALOG_PAGING,
	CATALOG_SORT,
	CATALOG_SORTS,
	type TCatalogFilter,
	type TCatalogSort,
} from "../constants/catalog";
import { PRODUCT_LIMIT } from "../constants/product";

export type TCatalogSearchValue = string | readonly string[] | undefined;

export type TCatalogSearchParams = Readonly<
	Record<string, TCatalogSearchValue>
>;

export type TCatalogState = {
	query: string;
	filters: readonly TCatalogFilter[];
	categorySlug: string | null;
	minPriceIdr: number | null;
	maxPriceIdr: number | null;
	sort: TCatalogSort;
	page: number;
};

const LIST_SEPARATOR = ",";
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DIGITS = /^\d{1,10}$/;
const MAX_PAGE = 10_000;

export const DEFAULT_CATALOG_STATE: TCatalogState = {
	query: "",
	filters: [],
	categorySlug: null,
	minPriceIdr: null,
	maxPriceIdr: null,
	sort: CATALOG_SORT.FEATURED,
	page: CATALOG_PAGING.FIRST_PAGE,
};

const values = (value: TCatalogSearchValue): readonly string[] =>
	typeof value === "string" ? [value] : (value ?? []);

const first = (value: TCatalogSearchValue): string =>
	S.trim(A.head(values(value)) ?? "");

const amount = (value: TCatalogSearchValue): number | null => {
	const raw = first(value);
	return DIGITS.test(raw) ? Number(raw) : null;
};

const isSort = (value: string): value is TCatalogSort =>
	A.includes(CATALOG_SORTS as readonly string[], value);

export const parseCatalogFilters = (
	value: TCatalogSearchValue,
): readonly TCatalogFilter[] => {
	const requested = pipe(
		values(value),
		A.map((entry: string): readonly string[] => S.split(entry, LIST_SEPARATOR)),
		A.flat,
		A.map(S.trim),
	);
	return A.filter(CATALOG_FILTERS, (filter: TCatalogFilter): boolean =>
		A.includes(requested, filter),
	);
};

export const catalogStateFromSearchParams = (
	params: TCatalogSearchParams,
): TCatalogState => {
	const sort = first(params[MARKETPLACE_CATALOG_PARAM.SORT]);
	const category = first(params[MARKETPLACE_CATALOG_PARAM.CATEGORY]);
	const page = amount(params[MARKETPLACE_CATALOG_PARAM.PAGE]);
	const min = amount(params[MARKETPLACE_CATALOG_PARAM.MIN_PRICE]);
	const max = amount(params[MARKETPLACE_CATALOG_PARAM.MAX_PRICE]);
	const swapped = min !== null && max !== null && min > max;
	return {
		query: S.slice(
			first(params[MARKETPLACE_CATALOG_PARAM.QUERY]),
			0,
			CATALOG_PAGING.QUERY_MAX,
		),
		filters: parseCatalogFilters(params[MARKETPLACE_CATALOG_PARAM.FILTER]),
		categorySlug:
			category.length <= PRODUCT_LIMIT.SLUG_MAX && SLUG.test(category)
				? category
				: null,
		minPriceIdr: swapped ? max : min,
		maxPriceIdr: swapped ? min : max,
		sort: isSort(sort) ? sort : CATALOG_SORT.FEATURED,
		page:
			page !== null && page >= CATALOG_PAGING.FIRST_PAGE
				? Math.min(page, MAX_PAGE)
				: CATALOG_PAGING.FIRST_PAGE,
	};
};

export const isFilteredCatalog = (state: TCatalogState): boolean =>
	state.query !== "" ||
	A.isNotEmpty(state.filters) ||
	state.categorySlug !== null ||
	state.minPriceIdr !== null ||
	state.maxPriceIdr !== null;

const optionalParam = (
	present: boolean,
	value: () => string,
): string | undefined => (present ? value() : undefined);

export const catalogParams = (
	state: TCatalogState,
): TMarketplaceCatalogParams => ({
	[MARKETPLACE_CATALOG_PARAM.QUERY]: optionalParam(
		state.query !== "",
		(): string => state.query,
	),
	[MARKETPLACE_CATALOG_PARAM.FILTER]: optionalParam(
		A.isNotEmpty(state.filters),
		(): string => A.join(state.filters, LIST_SEPARATOR),
	),
	[MARKETPLACE_CATALOG_PARAM.CATEGORY]: state.categorySlug ?? undefined,
	[MARKETPLACE_CATALOG_PARAM.MIN_PRICE]: optionalParam(
		state.minPriceIdr !== null,
		(): string => String(state.minPriceIdr),
	),
	[MARKETPLACE_CATALOG_PARAM.MAX_PRICE]: optionalParam(
		state.maxPriceIdr !== null,
		(): string => String(state.maxPriceIdr),
	),
	[MARKETPLACE_CATALOG_PARAM.SORT]: optionalParam(
		state.sort !== CATALOG_SORT.FEATURED,
		(): string => state.sort,
	),
	[MARKETPLACE_CATALOG_PARAM.PAGE]: optionalParam(
		state.page > CATALOG_PAGING.FIRST_PAGE,
		(): string => String(state.page),
	),
});

export const catalogHref = (
	state: TCatalogState,
	patch: Partial<TCatalogState>,
): string =>
	marketplaceCatalogPath(
		catalogParams({
			...state,
			page: CATALOG_PAGING.FIRST_PAGE,
			...patch,
		}),
	);

export const toggleCatalogFilter = (
	filters: readonly TCatalogFilter[],
	filter: TCatalogFilter,
): readonly TCatalogFilter[] =>
	A.includes(filters, filter)
		? A.reject(filters, (entry: TCatalogFilter): boolean => entry === filter)
		: A.filter(
				CATALOG_FILTERS,
				(entry: TCatalogFilter): boolean =>
					entry === filter || A.includes(filters, entry),
			);
