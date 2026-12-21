import { A, D, O } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import {
	ASSET_STATUS,
	BASIS_POINTS,
	DISCOUNT_KIND,
	PURCHASE_OPTION,
	PURCHASE_OPTIONS,
	type TPurchaseOption,
} from "./constants";
import type { TMarketplaceDiscount } from "./schema/commerce";
import type { TMarketplacePrice, TMarketplaceProduct } from "./schema/product";

export type TPricingAssets = Pick<
	TMarketplaceProduct,
	"figmaStatus" | "sourceStatus" | "designObjectKey" | "sourceObjectKey"
>;

export type TPricedLine = {
	unitPriceIdr: number;
	quantity: number;
};

export type TOrderTotals = {
	subtotalIdr: number;
	discountIdr: number;
	totalIdr: number;
};

export type TDiscountTerms = Pick<
	TMarketplaceDiscount,
	| "kind"
	| "value"
	| "minSubtotalIdr"
	| "maxRedemptions"
	| "redemptions"
	| "startsAt"
	| "endsAt"
	| "active"
>;

export type TDiscountValue = Pick<TDiscountTerms, "kind" | "value">;

export const DISCOUNT_REJECTION = {
	INACTIVE: "inactive",
	NOT_STARTED: "not_started",
	EXPIRED: "expired",
	EXHAUSTED: "exhausted",
	BELOW_MINIMUM: "below_minimum",
} as const;

export type TDiscountRejection =
	(typeof DISCOUNT_REJECTION)[keyof typeof DISCOUNT_REJECTION];

export const isDesignDeliverable = (assets: TPricingAssets): boolean =>
	assets.figmaStatus === ASSET_STATUS.AVAILABLE &&
	assets.designObjectKey !== null;

export const isSourceDeliverable = (assets: TPricingAssets): boolean =>
	assets.sourceStatus === ASSET_STATUS.AVAILABLE &&
	assets.sourceObjectKey !== null;

export const isOptionAvailable = (
	assets: TPricingAssets,
	option: TPurchaseOption,
): boolean =>
	match(option)
		.with(PURCHASE_OPTION.DESIGN, (): boolean => isDesignDeliverable(assets))
		.with(PURCHASE_OPTION.SOURCE, (): boolean => isSourceDeliverable(assets))
		.with(
			PURCHASE_OPTION.BUNDLE,
			(): boolean => isDesignDeliverable(assets) && isSourceDeliverable(assets),
		)
		.exhaustive();

export const optionPrice = (
	prices: readonly TMarketplacePrice[],
	option: TPurchaseOption,
): number | null =>
	O.toNullable(
		O.map(
			A.find(
				prices,
				(price: TMarketplacePrice): boolean => price.option === option,
			),
			(price: TMarketplacePrice): number => price.amountIdr,
		),
	);

export const isOptionPurchasable = (
	assets: TPricingAssets,
	prices: readonly TMarketplacePrice[],
	option: TPurchaseOption,
): boolean =>
	isOptionAvailable(assets, option) && optionPrice(prices, option) !== null;

export const purchasableOptions = (
	assets: TPricingAssets,
	prices: readonly TMarketplacePrice[],
): readonly TPurchaseOption[] =>
	A.filter(PURCHASE_OPTIONS, (option: TPurchaseOption): boolean =>
		isOptionPurchasable(assets, prices, option),
	);

export const fromPrice = (
	assets: TPricingAssets,
	prices: readonly TMarketplacePrice[],
): number | null =>
	A.reduce(
		purchasableOptions(assets, prices),
		null as number | null,
		(lowest: number | null, option: TPurchaseOption): number | null => {
			const amount = optionPrice(prices, option) ?? 0;
			return lowest === null || amount < lowest ? amount : lowest;
		},
	);

export const licensedPrice = (
	basePriceIdr: number,
	multiplierBp: number,
): number => Math.round((basePriceIdr * multiplierBp) / BASIS_POINTS);

export const lineTotal = (line: TPricedLine): number =>
	line.unitPriceIdr * line.quantity;

export const subtotal = (lines: readonly TPricedLine[]): number =>
	A.reduce(
		lines,
		0,
		(sum: number, line: TPricedLine): number => sum + lineTotal(line),
	);

export const discountRejection = (
	discount: TDiscountTerms,
	subtotalIdr: number,
	now: number,
): TDiscountRejection | null =>
	match(discount)
		.when(
			(terms: TDiscountTerms): boolean => !terms.active,
			(): TDiscountRejection => DISCOUNT_REJECTION.INACTIVE,
		)
		.when(
			(terms: TDiscountTerms): boolean =>
				terms.startsAt !== null && now < terms.startsAt,
			(): TDiscountRejection => DISCOUNT_REJECTION.NOT_STARTED,
		)
		.when(
			(terms: TDiscountTerms): boolean =>
				terms.endsAt !== null && now >= terms.endsAt,
			(): TDiscountRejection => DISCOUNT_REJECTION.EXPIRED,
		)
		.when(
			(terms: TDiscountTerms): boolean =>
				terms.maxRedemptions !== null &&
				terms.redemptions >= terms.maxRedemptions,
			(): TDiscountRejection => DISCOUNT_REJECTION.EXHAUSTED,
		)
		.when(
			(terms: TDiscountTerms): boolean => subtotalIdr < terms.minSubtotalIdr,
			(): TDiscountRejection => DISCOUNT_REJECTION.BELOW_MINIMUM,
		)
		.otherwise((): null => null);

export const discountAmount = (
	discount: TDiscountValue,
	subtotalIdr: number,
): number =>
	Math.min(
		subtotalIdr,
		match(discount.kind)
			.with(DISCOUNT_KIND.PERCENT, (): number =>
				Math.round((subtotalIdr * discount.value) / BASIS_POINTS),
			)
			.with(DISCOUNT_KIND.FIXED, (): number => discount.value)
			.exhaustive(),
	);

export const orderTotals = (
	lines: readonly TPricedLine[],
	discount: TDiscountValue | null,
): TOrderTotals => {
	const subtotalIdr = subtotal(lines);
	const discountIdr = discount ? discountAmount(discount, subtotalIdr) : 0;
	return { subtotalIdr, discountIdr, totalIdr: subtotalIdr - discountIdr };
};

export const optionPrices = (
	prices: readonly TMarketplacePrice[],
): Partial<Record<TPurchaseOption, number>> =>
	D.fromPairs(
		A.map(prices, (price: TMarketplacePrice): [TPurchaseOption, number] => [
			price.option,
			price.amountIdr,
		]),
	);
