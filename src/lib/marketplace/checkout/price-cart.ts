import { A, O } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import {
	mergeCartItems,
	type TMarketplaceCartItem,
	type TMarketplaceCartItems,
} from "@/components/marketplace/cart/cart-items";
import { MARKETPLACE_MESSAGE } from "@/messages";
import type { TLicenseTier, TPurchaseOption } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { isOptionAvailable, licensedPrice, optionPrice } from "../pricing";
import { listLicenses } from "../repository/licenses";
import { listPricesForProducts } from "../repository/prices";
import { getPublishedProductBySlug } from "../repository/products";
import type { TMarketplaceLicense } from "../schema/commerce";
import type { TMarketplacePrice, TMarketplaceProduct } from "../schema/product";

export type TQuoteLine = {
	slug: string;
	option: TPurchaseOption;
	license: TLicenseTier;
	quantity: number;
	productId: string | null;
	productName: string;
	thumbnail: string | null;
	licenseName: string;
	multiplierBp: number;
	basePriceIdr: number;
	unitPriceIdr: number;
	lineTotalIdr: number;
	issue: string | null;
};

type TLineSource = {
	item: TMarketplaceCartItem;
	product: TMarketplaceProduct | null;
	license: TMarketplaceLicense | null;
	prices: readonly TMarketplacePrice[];
};

const lineIssue = (source: TLineSource): string | null =>
	match(source)
		.with(
			{ product: null },
			(): string => MARKETPLACE_MESSAGE.ERROR.PRODUCT_NOT_FOUND,
		)
		.with(
			{ license: null },
			(): string => MARKETPLACE_MESSAGE.ERROR.LICENSE_NOT_FOUND,
		)
		.with(
			{ license: { active: false } },
			(): string => MARKETPLACE_MESSAGE.ERROR.LICENSE_INACTIVE,
		)
		.when(
			(value: TLineSource): boolean =>
				value.product !== null &&
				!isOptionAvailable(value.product, value.item.option),
			(): string => MARKETPLACE_MESSAGE.ERROR.OPTION_UNAVAILABLE,
		)
		.when(
			(value: TLineSource): boolean =>
				optionPrice(value.prices, value.item.option) === null,
			(): string => MARKETPLACE_MESSAGE.ERROR.PRICE_MISSING,
		)
		.otherwise((): null => null);

const quoteLine = (source: TLineSource): TQuoteLine => {
	const issue = lineIssue(source);
	const basePriceIdr = optionPrice(source.prices, source.item.option) ?? 0;
	const multiplierBp = source.license?.multiplierBp ?? 0;
	const unitPriceIdr = licensedPrice(basePriceIdr, multiplierBp);
	return {
		slug: source.item.slug,
		option: source.item.option,
		license: source.item.license,
		quantity: source.item.quantity,
		productId: source.product?.id ?? null,
		productName: source.product?.name ?? source.item.slug,
		thumbnail: source.product?.thumbnail ?? null,
		licenseName: source.license?.name ?? source.item.license,
		multiplierBp,
		basePriceIdr,
		unitPriceIdr,
		lineTotalIdr: issue === null ? unitPriceIdr * source.item.quantity : 0,
		issue,
	};
};

export const priceCartLines = async (
	db: TMarketplaceDatabase,
	items: TMarketplaceCartItems,
): Promise<TQuoteLine[]> => {
	const merged = mergeCartItems(items);
	const products = await Promise.all(
		A.map(
			merged,
			(item: TMarketplaceCartItem): Promise<TMarketplaceProduct | null> =>
				getPublishedProductBySlug(db, item.slug),
		),
	);
	const productIds = A.uniq(
		A.filterMap(products, (product: TMarketplaceProduct | null) =>
			O.map(
				O.fromNullable(product),
				(found: TMarketplaceProduct): string => found.id,
			),
		),
	);
	const prices = await listPricesForProducts(db, productIds);
	const licenses = await listLicenses(db);
	return [
		...A.mapWithIndex(
			merged,
			(index: number, item: TMarketplaceCartItem): TQuoteLine => {
				const product = products[index] ?? null;
				return quoteLine({
					item,
					product,
					license: O.toNullable(
						A.find(
							licenses,
							(license: TMarketplaceLicense): boolean =>
								license.tier === item.license,
						),
					),
					prices: A.filter(
						prices,
						(price: TMarketplacePrice): boolean =>
							price.productId === product?.id,
					),
				});
			},
		),
	];
};
