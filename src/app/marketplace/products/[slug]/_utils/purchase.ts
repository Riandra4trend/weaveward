import { A, O } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import {
	ASSET_STATUS,
	LICENSE_TIER,
	type TLicenseTier,
	type TPurchaseOption,
} from "@/lib/marketplace/constants/product";
import { licensedPrice } from "@/lib/marketplace/pricing";
import type {
	TStorefrontLicense,
	TStorefrontOption,
} from "@/lib/marketplace/storefront/types";

export const OPTION_BLOCK = {
	PENDING: "pending",
	REVIEW: "review",
	UNAVAILABLE: "unavailable",
	UNPRICED: "unpriced",
} as const;

export type TOptionBlock = (typeof OPTION_BLOCK)[keyof typeof OPTION_BLOCK];

export type TPurchaseSelection = {
	option: TPurchaseOption | null;
	tier: TLicenseTier | null;
};

export type TOptionChoice = {
	option: TPurchaseOption;
	block: TOptionBlock | null;
	priceIdr: number | null;
};

export type TLicenseChoice = {
	license: TStorefrontLicense;
	priceIdr: number | null;
};

export const optionBlock = (option: TStorefrontOption): TOptionBlock | null =>
	option.purchasable
		? null
		: match(option.assetStatus)
				.with(ASSET_STATUS.PENDING, (): TOptionBlock => OPTION_BLOCK.PENDING)
				.with(ASSET_STATUS.REVIEW, (): TOptionBlock => OPTION_BLOCK.REVIEW)
				.with(
					ASSET_STATUS.UNAVAILABLE,
					(): TOptionBlock => OPTION_BLOCK.UNAVAILABLE,
				)
				.with(ASSET_STATUS.AVAILABLE, (): TOptionBlock => OPTION_BLOCK.UNPRICED)
				.exhaustive();

export const defaultOption = (
	options: readonly TStorefrontOption[],
): TPurchaseOption | null =>
	O.toNullable(
		O.map(
			A.find(
				options,
				(option: TStorefrontOption): boolean => option.purchasable,
			),
			(option: TStorefrontOption): TPurchaseOption => option.option,
		),
	);

export const defaultTier = (
	licenses: readonly TStorefrontLicense[],
): TLicenseTier | null =>
	(
		A.find(
			licenses,
			(license: TStorefrontLicense): boolean =>
				license.tier === LICENSE_TIER.PERSONAL,
		) ?? A.head(licenses)
	)?.tier ?? null;

export const defaultSelection = (
	options: readonly TStorefrontOption[],
	licenses: readonly TStorefrontLicense[],
): TPurchaseSelection => ({
	option: defaultOption(options),
	tier: defaultTier(licenses),
});

export const findOption = (
	options: readonly TStorefrontOption[],
	option: TPurchaseOption | null,
): TStorefrontOption | null =>
	O.toNullable(
		A.find(
			options,
			(entry: TStorefrontOption): boolean => entry.option === option,
		),
	);

export const findLicense = (
	licenses: readonly TStorefrontLicense[],
	tier: TLicenseTier | null,
): TStorefrontLicense | null =>
	O.toNullable(
		A.find(
			licenses,
			(entry: TStorefrontLicense): boolean => entry.tier === tier,
		),
	);

export const tierPrice = (
	option: TStorefrontOption | null,
	license: TStorefrontLicense | null,
): number | null =>
	option === null || license === null || option.basePriceIdr === null
		? null
		: licensedPrice(option.basePriceIdr, license.multiplierBp);

export const optionChoices = (
	options: readonly TStorefrontOption[],
	license: TStorefrontLicense | null,
): readonly TOptionChoice[] =>
	A.map(options, (option: TStorefrontOption): TOptionChoice => {
		const block = optionBlock(option);
		return {
			option: option.option,
			block,
			priceIdr: block === null ? tierPrice(option, license) : null,
		};
	});

export const licenseChoices = (
	licenses: readonly TStorefrontLicense[],
	option: TStorefrontOption | null,
): readonly TLicenseChoice[] =>
	A.map(
		licenses,
		(license: TStorefrontLicense): TLicenseChoice => ({
			license,
			priceIdr: option?.purchasable ? tierPrice(option, license) : null,
		}),
	);

export const selectionTotal = (
	options: readonly TStorefrontOption[],
	licenses: readonly TStorefrontLicense[],
	selection: TPurchaseSelection,
): number | null => {
	const option = findOption(options, selection.option);
	return option?.purchasable
		? tierPrice(option, findLicense(licenses, selection.tier))
		: null;
};

export const canPurchase = (
	options: readonly TStorefrontOption[],
	licenses: readonly TStorefrontLicense[],
): boolean => defaultOption(options) !== null && A.isNotEmpty(licenses);
