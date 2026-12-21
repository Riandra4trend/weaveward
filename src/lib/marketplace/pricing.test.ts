import { describe, expect, it } from "vitest";
import {
	ASSET_STATUS,
	DEFAULT_LICENSE_MULTIPLIER_BP,
	DEFAULT_PRICES_IDR,
	DISCOUNT_KIND,
	LICENSE_TIER,
	PRICE_PROFILE,
	PURCHASE_OPTION,
	type TPurchaseOption,
} from "./constants";
import {
	DISCOUNT_REJECTION,
	discountAmount,
	discountRejection,
	fromPrice,
	isOptionAvailable,
	isOptionPurchasable,
	licensedPrice,
	orderTotals,
	purchasableOptions,
	type TDiscountTerms,
	type TPricingAssets,
} from "./pricing";
import type { TMarketplacePrice } from "./schema/product";

const NOW = 1_767_225_600_000;
const WEBSITE = DEFAULT_PRICES_IDR[PRICE_PROFILE.WEBSITE];

const price = (
	option: TPurchaseOption,
	amountIdr: number,
): TMarketplacePrice => ({
	id: option,
	productId: "product",
	option,
	amountIdr,
	updatedAt: NOW,
});

const PRICES: TMarketplacePrice[] = [
	price(PURCHASE_OPTION.DESIGN, WEBSITE[PURCHASE_OPTION.DESIGN]),
	price(PURCHASE_OPTION.SOURCE, WEBSITE[PURCHASE_OPTION.SOURCE]),
	price(PURCHASE_OPTION.BUNDLE, WEBSITE[PURCHASE_OPTION.BUNDLE]),
];

const SOURCE_ONLY: TPricingAssets = {
	figmaStatus: ASSET_STATUS.PENDING,
	sourceStatus: ASSET_STATUS.AVAILABLE,
	designObjectKey: null,
	sourceObjectKey: "products/shop/source.zip",
};

const BOTH: TPricingAssets = {
	figmaStatus: ASSET_STATUS.AVAILABLE,
	sourceStatus: ASSET_STATUS.AVAILABLE,
	designObjectKey: "products/shop/design.fig",
	sourceObjectKey: "products/shop/source.zip",
};

const NOT_UPLOADED: TPricingAssets = {
	...BOTH,
	designObjectKey: null,
	sourceObjectKey: null,
};

const DISCOUNT: TDiscountTerms = {
	kind: DISCOUNT_KIND.PERCENT,
	value: 1_000,
	minSubtotalIdr: 0,
	maxRedemptions: null,
	redemptions: 0,
	startsAt: null,
	endsAt: null,
	active: true,
};

describe("option availability", (): void => {
	it("needs the matching asset for each option and both for the bundle", (): void => {
		expect(isOptionAvailable(SOURCE_ONLY, PURCHASE_OPTION.SOURCE)).toBe(true);
		expect(isOptionAvailable(SOURCE_ONLY, PURCHASE_OPTION.DESIGN)).toBe(false);
		expect(isOptionAvailable(SOURCE_ONLY, PURCHASE_OPTION.BUNDLE)).toBe(false);
		expect(isOptionAvailable(BOTH, PURCHASE_OPTION.BUNDLE)).toBe(true);
	});

	it("keeps options unavailable until their files are uploaded", (): void => {
		expect(isOptionAvailable(NOT_UPLOADED, PURCHASE_OPTION.DESIGN)).toBe(false);
		expect(isOptionAvailable(NOT_UPLOADED, PURCHASE_OPTION.SOURCE)).toBe(false);
		expect(isOptionAvailable(NOT_UPLOADED, PURCHASE_OPTION.BUNDLE)).toBe(false);
		expect(
			isOptionAvailable(
				{ ...BOTH, sourceObjectKey: null },
				PURCHASE_OPTION.BUNDLE,
			),
		).toBe(false);
		expect(
			isOptionAvailable(
				{ ...BOTH, figmaStatus: ASSET_STATUS.REVIEW },
				PURCHASE_OPTION.DESIGN,
			),
		).toBe(false);
		expect(purchasableOptions(NOT_UPLOADED, PRICES)).toEqual([]);
	});

	it("needs a price before an available option is purchasable", (): void => {
		expect(isOptionPurchasable(BOTH, [], PURCHASE_OPTION.DESIGN)).toBe(false);
		expect(purchasableOptions(SOURCE_ONLY, PRICES)).toEqual([
			PURCHASE_OPTION.SOURCE,
		]);
		expect(purchasableOptions(BOTH, PRICES)).toHaveLength(3);
	});

	it("starts from the cheapest purchasable option", (): void => {
		expect(fromPrice(SOURCE_ONLY, PRICES)).toBe(
			WEBSITE[PURCHASE_OPTION.SOURCE],
		);
		expect(fromPrice(BOTH, PRICES)).toBe(WEBSITE[PURCHASE_OPTION.DESIGN]);
		expect(fromPrice(SOURCE_ONLY, [])).toBeNull();
	});
});

describe("licensedPrice", (): void => {
	it("applies the license multiplier in basis points and rounds to whole rupiah", (): void => {
		const multipliers = DEFAULT_LICENSE_MULTIPLIER_BP;
		expect(licensedPrice(449_000, multipliers[LICENSE_TIER.PERSONAL])).toBe(
			449_000,
		);
		expect(licensedPrice(449_000, multipliers[LICENSE_TIER.COMMERCIAL])).toBe(
			673_500,
		);
		expect(licensedPrice(1_490_000, multipliers[LICENSE_TIER.EXTENDED])).toBe(
			4_470_000,
		);
		expect(licensedPrice(2_990_000, multipliers[LICENSE_TIER.AGENCY])).toBe(
			14_950_000,
		);
		expect(licensedPrice(333, 15_000)).toBe(500);
		expect(Number.isInteger(licensedPrice(449_001, 15_001))).toBe(true);
	});
});

describe("discounts", (): void => {
	it("computes percent and fixed discounts without going below zero", (): void => {
		expect(discountAmount(DISCOUNT, 1_790_000)).toBe(179_000);
		expect(
			discountAmount({ kind: DISCOUNT_KIND.FIXED, value: 500_000 }, 449_000),
		).toBe(449_000);
	});

	it("rejects inactive, early, expired, exhausted and below minimum codes", (): void => {
		expect(discountRejection(DISCOUNT, 100, NOW)).toBeNull();
		expect(discountRejection({ ...DISCOUNT, active: false }, 100, NOW)).toBe(
			DISCOUNT_REJECTION.INACTIVE,
		);
		expect(
			discountRejection({ ...DISCOUNT, startsAt: NOW + 1 }, 100, NOW),
		).toBe(DISCOUNT_REJECTION.NOT_STARTED);
		expect(discountRejection({ ...DISCOUNT, endsAt: NOW }, 100, NOW)).toBe(
			DISCOUNT_REJECTION.EXPIRED,
		);
		expect(
			discountRejection(
				{ ...DISCOUNT, maxRedemptions: 2, redemptions: 2 },
				100,
				NOW,
			),
		).toBe(DISCOUNT_REJECTION.EXHAUSTED);
		expect(
			discountRejection({ ...DISCOUNT, minSubtotalIdr: 1_000 }, 999, NOW),
		).toBe(DISCOUNT_REJECTION.BELOW_MINIMUM);
	});
});

describe("orderTotals", (): void => {
	it("sums lines and subtracts the discount as integers", (): void => {
		const lines = [
			{ unitPriceIdr: 673_500, quantity: 1 },
			{ unitPriceIdr: 1_490_000, quantity: 2 },
		];
		expect(orderTotals(lines, null)).toEqual({
			subtotalIdr: 3_653_500,
			discountIdr: 0,
			totalIdr: 3_653_500,
		});
		expect(orderTotals(lines, DISCOUNT)).toEqual({
			subtotalIdr: 3_653_500,
			discountIdr: 365_350,
			totalIdr: 3_288_150,
		});
	});
});
