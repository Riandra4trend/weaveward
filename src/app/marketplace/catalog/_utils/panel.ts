import { A, S } from "@mobily/ts-belt";
import type { TStorefrontCategory } from "@/lib/marketplace/storefront/types";

const ID_SEPARATOR = "-";
const NON_DIGITS = /\D/g;
const PRICE_MAX_DIGITS = 10;

export const controlId = (prefix: string, key: string): string =>
	`${prefix}${ID_SEPARATOR}${key}`;

export const priceFromInput = (value: string): number | null => {
	const digits = S.slice(
		S.replaceByRe(value, NON_DIGITS, ""),
		0,
		PRICE_MAX_DIGITS,
	);
	return digits === "" ? null : Number(digits);
};

export const visibleCategories = (
	categories: readonly TStorefrontCategory[],
	selected: string | null,
): readonly TStorefrontCategory[] =>
	A.filter(
		categories,
		(category: TStorefrontCategory): boolean =>
			category.productCount > 0 || category.slug === selected,
	);
