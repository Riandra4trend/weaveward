import { A, D, pipe, S } from "@mobily/ts-belt";
import type { TMarketplaceCategory } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { fillTemplate, formatIdr } from "../../_utils/format";
import { PRODUCT_FILTER_PARAM } from "../_constants/product-filter";

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

export const hasProductFilters = (params: Record<string, string>): boolean =>
	A.some(D.values(PRODUCT_FILTER_PARAM), (key: string): boolean =>
		S.isNotEmpty(S.trim(D.get(params, key) ?? "")),
	);

export const categoryNames = (
	categories: readonly TMarketplaceCategory[],
): Record<string, string> =>
	pipe(
		categories,
		A.map((category: TMarketplaceCategory): readonly [string, string] => [
			category.slug,
			category.name,
		]),
		D.fromPairs,
	);

export const fromPriceText = (fromPriceIdr: number | null): string =>
	fromPriceIdr === null
		? M.NOT_PRICED
		: fillTemplate(M.FROM_PRICE, { price: formatIdr(fromPriceIdr) });
