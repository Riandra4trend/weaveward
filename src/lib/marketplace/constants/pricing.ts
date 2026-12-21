import {
	LICENSE_TIER,
	PURCHASE_OPTION,
	type TLicenseTier,
	type TPurchaseOption,
} from "./product";

export const PRICE_PROFILE = {
	WEBSITE: "website",
	BUSINESS_APP: "business-app",
} as const;

export type TPriceProfile = (typeof PRICE_PROFILE)[keyof typeof PRICE_PROFILE];

export const DEFAULT_PRICES_IDR: Readonly<
	Record<TPriceProfile, Readonly<Record<TPurchaseOption, number>>>
> = {
	[PRICE_PROFILE.WEBSITE]: {
		[PURCHASE_OPTION.DESIGN]: 449_000,
		[PURCHASE_OPTION.SOURCE]: 1_490_000,
		[PURCHASE_OPTION.BUNDLE]: 1_790_000,
	},
	[PRICE_PROFILE.BUSINESS_APP]: {
		[PURCHASE_OPTION.DESIGN]: 749_000,
		[PURCHASE_OPTION.SOURCE]: 2_490_000,
		[PURCHASE_OPTION.BUNDLE]: 2_990_000,
	},
};

export const DEFAULT_LICENSE_MULTIPLIER_BP: Readonly<
	Record<TLicenseTier, number>
> = {
	[LICENSE_TIER.PERSONAL]: 10_000,
	[LICENSE_TIER.COMMERCIAL]: 15_000,
	[LICENSE_TIER.EXTENDED]: 30_000,
	[LICENSE_TIER.AGENCY]: 50_000,
};

export const ORDER_LIMIT = {
	MAX_ITEMS: 20,
	MAX_QUANTITY: 10,
	MAX_TOTAL_IDR: 1_000_000_000,
} as const;
