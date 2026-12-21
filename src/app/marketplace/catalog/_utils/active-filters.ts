import { A, D, O, pipe } from "@mobily/ts-belt";
import { formatIdr } from "@/components/marketplace/format-idr";
import type { TCatalogFilter } from "@/lib/marketplace/constants/catalog";
import {
	catalogHref,
	type TCatalogState,
	toggleCatalogFilter,
} from "@/lib/marketplace/storefront/catalog-query";
import type { TStorefrontCategory } from "@/lib/marketplace/storefront/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { FILTER_LABEL } from "../_constants/catalog";

export type TActiveChip = {
	label: string;
	href: string;
};

const BROWSE = MARKETPLACE_MESSAGE.BROWSE;

const categoryName = (
	categories: readonly TStorefrontCategory[],
	slug: string,
): string =>
	pipe(
		A.find(
			categories,
			(category: TStorefrontCategory): boolean => category.slug === slug,
		),
		O.map((category: TStorefrontCategory): string => category.name),
		O.getWithDefault(slug),
	);

export const activeChips = (
	state: TCatalogState,
	categories: readonly TStorefrontCategory[],
): readonly TActiveChip[] => [
	...(state.query === ""
		? []
		: [
				{
					label: BROWSE.SEARCH_CHIP(state.query),
					href: catalogHref(state, { query: "" }),
				},
			]),
	...A.map(
		state.filters,
		(filter: TCatalogFilter): TActiveChip => ({
			label: D.getUnsafe(FILTER_LABEL, filter),
			href: catalogHref(state, {
				filters: toggleCatalogFilter(state.filters, filter),
			}),
		}),
	),
	...(state.categorySlug === null
		? []
		: [
				{
					label: categoryName(categories, state.categorySlug),
					href: catalogHref(state, { categorySlug: null }),
				},
			]),
	...(state.minPriceIdr === null
		? []
		: [
				{
					label: BROWSE.MIN_CHIP(formatIdr(state.minPriceIdr)),
					href: catalogHref(state, { minPriceIdr: null }),
				},
			]),
	...(state.maxPriceIdr === null
		? []
		: [
				{
					label: BROWSE.MAX_CHIP(formatIdr(state.maxPriceIdr)),
					href: catalogHref(state, { maxPriceIdr: null }),
				},
			]),
];
