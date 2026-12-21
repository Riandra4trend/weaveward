import { describe, expect, it } from "vitest";
import { ASSET_STATUS, PURCHASE_OPTION } from "../constants";
import type { TMarketplaceProduct } from "../schema/product";
import { optionAssetStatus, productHighlights } from "./view";

const assets = (overrides: Partial<TMarketplaceProduct>): TMarketplaceProduct =>
	({
		figmaStatus: ASSET_STATUS.AVAILABLE,
		sourceStatus: ASSET_STATUS.AVAILABLE,
		designObjectKey: "products/a/design.fig",
		sourceObjectKey: "products/a/source.zip",
		...overrides,
	}) as TMarketplaceProduct;

describe("optionAssetStatus", () => {
	it("treats an available option without an uploaded file as pending", () => {
		const product = assets({ designObjectKey: null });
		expect(optionAssetStatus(product, PURCHASE_OPTION.DESIGN)).toBe(
			ASSET_STATUS.PENDING,
		);
		expect(optionAssetStatus(product, PURCHASE_OPTION.SOURCE)).toBe(
			ASSET_STATUS.AVAILABLE,
		);
	});

	it("gives the bundle the least ready status of its parts", () => {
		expect(
			optionAssetStatus(
				assets({ figmaStatus: ASSET_STATUS.REVIEW }),
				PURCHASE_OPTION.BUNDLE,
			),
		).toBe(ASSET_STATUS.REVIEW);
		expect(
			optionAssetStatus(
				assets({
					figmaStatus: ASSET_STATUS.REVIEW,
					sourceStatus: ASSET_STATUS.UNAVAILABLE,
				}),
				PURCHASE_OPTION.BUNDLE,
			),
		).toBe(ASSET_STATUS.UNAVAILABLE);
		expect(optionAssetStatus(assets({}), PURCHASE_OPTION.BUNDLE)).toBe(
			ASSET_STATUS.AVAILABLE,
		);
	});
});

describe("productHighlights", () => {
	it("keeps human labels and drops slug tags", () => {
		expect(
			productHighlights(["web-apps", "retail", "Online booking", "QRIS"]),
		).toEqual(["Online booking", "QRIS"]);
	});
});
