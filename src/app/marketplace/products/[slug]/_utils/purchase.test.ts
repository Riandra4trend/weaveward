import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import {
	ASSET_STATUS,
	LICENSE_TIER,
	PURCHASE_OPTION,
	type TAssetStatus,
	type TLicenseTier,
	type TPurchaseOption,
} from "@/lib/marketplace/constants/product";
import type {
	TStorefrontLicense,
	TStorefrontOption,
} from "@/lib/marketplace/storefront/types";
import {
	canPurchase,
	defaultSelection,
	licenseChoices,
	OPTION_BLOCK,
	optionBlock,
	optionChoices,
	selectionTotal,
	type TLicenseChoice,
	type TOptionChoice,
} from "./purchase";

const option = (
	value: TPurchaseOption,
	purchasable: boolean,
	basePriceIdr: number | null,
	assetStatus: TAssetStatus,
): TStorefrontOption => ({
	option: value,
	purchasable,
	basePriceIdr,
	assetStatus,
});

const license = (
	tier: TLicenseTier,
	multiplierBp: number,
): TStorefrontLicense => ({
	tier,
	name: tier,
	multiplierBp,
	summary: "",
	terms: "",
});

const OPTIONS: readonly TStorefrontOption[] = [
	option(PURCHASE_OPTION.DESIGN, false, 400_000, ASSET_STATUS.PENDING),
	option(PURCHASE_OPTION.SOURCE, true, 900_000, ASSET_STATUS.AVAILABLE),
	option(PURCHASE_OPTION.BUNDLE, false, null, ASSET_STATUS.AVAILABLE),
];

const LICENSES: readonly TStorefrontLicense[] = [
	license(LICENSE_TIER.COMMERCIAL, 25_000),
	license(LICENSE_TIER.PERSONAL, 10_000),
	license(LICENSE_TIER.AGENCY, 50_000),
];

describe("purchase selection", (): void => {
	it("defaults to the first purchasable option and the personal tier", (): void => {
		expect(defaultSelection(OPTIONS, LICENSES)).toEqual({
			option: PURCHASE_OPTION.SOURCE,
			tier: LICENSE_TIER.PERSONAL,
		});
	});

	it("falls back to the first license without a personal tier", (): void => {
		expect(
			defaultSelection(OPTIONS, [license(LICENSE_TIER.EXTENDED, 40_000)]).tier,
		).toBe(LICENSE_TIER.EXTENDED);
	});

	it("selects nothing when no option is purchasable", (): void => {
		const unsold = [OPTIONS[0] as TStorefrontOption];
		expect(defaultSelection(unsold, []).option).toBeNull();
		expect(canPurchase(unsold, LICENSES)).toBe(false);
		expect(canPurchase(OPTIONS, [])).toBe(false);
		expect(canPurchase(OPTIONS, LICENSES)).toBe(true);
	});
});

describe("option blocks", (): void => {
	it("derives the reason from the asset status or the missing price", (): void => {
		expect(
			A.map(
				[
					option(PURCHASE_OPTION.DESIGN, false, 1, ASSET_STATUS.PENDING),
					option(PURCHASE_OPTION.DESIGN, false, 1, ASSET_STATUS.REVIEW),
					option(PURCHASE_OPTION.DESIGN, false, 1, ASSET_STATUS.UNAVAILABLE),
					option(PURCHASE_OPTION.DESIGN, false, null, ASSET_STATUS.AVAILABLE),
					option(PURCHASE_OPTION.DESIGN, true, 1, ASSET_STATUS.AVAILABLE),
				],
				optionBlock,
			),
		).toEqual([
			OPTION_BLOCK.PENDING,
			OPTION_BLOCK.REVIEW,
			OPTION_BLOCK.UNAVAILABLE,
			OPTION_BLOCK.UNPRICED,
			null,
		]);
	});

	it("prices only purchasable options at the selected tier", (): void => {
		expect(
			A.map(
				optionChoices(OPTIONS, license(LICENSE_TIER.COMMERCIAL, 25_000)),
				(choice: TOptionChoice): number | null => choice.priceIdr,
			),
		).toEqual([null, 2_250_000, null]);
	});
});

describe("licensed prices", (): void => {
	it("prices every tier for the selected option", (): void => {
		expect(
			A.map(
				licenseChoices(LICENSES, OPTIONS[1] as TStorefrontOption),
				(choice: TLicenseChoice): number | null => choice.priceIdr,
			),
		).toEqual([2_250_000, 900_000, 4_500_000]);
	});

	it("computes the total from the selected option and tier", (): void => {
		expect(
			selectionTotal(OPTIONS, LICENSES, {
				option: PURCHASE_OPTION.SOURCE,
				tier: LICENSE_TIER.AGENCY,
			}),
		).toBe(4_500_000);
		expect(
			selectionTotal(OPTIONS, LICENSES, {
				option: PURCHASE_OPTION.DESIGN,
				tier: LICENSE_TIER.PERSONAL,
			}),
		).toBeNull();
		expect(
			selectionTotal(OPTIONS, LICENSES, {
				option: PURCHASE_OPTION.SOURCE,
				tier: null,
			}),
		).toBeNull();
	});
});
