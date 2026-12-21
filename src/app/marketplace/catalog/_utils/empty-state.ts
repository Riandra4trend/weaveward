import { match } from "ts-pattern";
import {
	catalogHref,
	isFilteredCatalog,
	type TCatalogState,
} from "@/lib/marketplace/storefront/catalog-query";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";

export type TEmptyContent = {
	title: string;
	body: string | null;
	actionLabel: string;
	href: string;
};

type TEmptyInput = {
	filtered: boolean;
	total: number;
};

const BROWSE = MARKETPLACE_MESSAGE.BROWSE;

export const emptyContent = (
	state: TCatalogState,
	total: number,
	clearHref: string,
): TEmptyContent =>
	match<TEmptyInput, TEmptyContent>({
		filtered: isFilteredCatalog(state),
		total,
	})
		.when(
			(input: TEmptyInput): boolean => input.total > 0,
			(): TEmptyContent => ({
				title: BROWSE.PAGE_BEYOND_TITLE,
				body: null,
				actionLabel: BROWSE.PAGE_BEYOND_ACTION,
				href: catalogHref(state, {}),
			}),
		)
		.when(
			(input: TEmptyInput): boolean => input.filtered,
			(): TEmptyContent => ({
				title: BROWSE.EMPTY_TITLE,
				body: BROWSE.EMPTY_BODY,
				actionLabel: BROWSE.EMPTY_ACTION,
				href: clearHref,
			}),
		)
		.otherwise(
			(): TEmptyContent => ({
				title: BROWSE.EMPTY_CATALOG_TITLE,
				body: BROWSE.EMPTY_CATALOG_BODY,
				actionLabel: BROWSE.EMPTY_CATALOG_ACTION,
				href: ROUTE.WORK,
			}),
		);
