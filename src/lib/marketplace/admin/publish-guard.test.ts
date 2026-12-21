import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { HTTP_STATUS } from "@/shared/http";
import {
	ASSET_STATUS,
	PRODUCT_STATUS,
	PURCHASE_OPTION,
	PURCHASE_OPTIONS,
	type TPurchaseOption,
} from "../constants";
import { isOptionPurchasable, type TPricingAssets } from "../pricing";
import type { TMarketplacePrice } from "../schema/product";
import { ADMIN_UPLOAD_KIND } from "./constants";
import {
	assertStatusAllowed,
	assetRemovalBlocked,
	isPublishable,
	OPTION_GAP,
	optionReadiness,
	publishBlockExplanation,
	type TOptionReadiness,
	type TPriceAmounts,
} from "./publish-guard";

const READY: TPricingAssets = {
	figmaStatus: ASSET_STATUS.AVAILABLE,
	sourceStatus: ASSET_STATUS.AVAILABLE,
	designObjectKey: "products/demo/design-1.fig",
	sourceObjectKey: "products/demo/source-1.zip",
};

const NOTHING: TPricingAssets = {
	figmaStatus: ASSET_STATUS.PENDING,
	sourceStatus: ASSET_STATUS.REVIEW,
	designObjectKey: null,
	sourceObjectKey: null,
};

const ALL_PRICES: TPriceAmounts[] = [
	{ option: PURCHASE_OPTION.DESIGN, amountIdr: 449_000 },
	{ option: PURCHASE_OPTION.SOURCE, amountIdr: 1_490_000 },
	{ option: PURCHASE_OPTION.BUNDLE, amountIdr: 1_790_000 },
];

const readinessOf = (
	readiness: readonly TOptionReadiness[],
	option: TPurchaseOption,
): TOptionReadiness | null | undefined =>
	A.find(
		readiness,
		(entry: TOptionReadiness): boolean => entry.option === option,
	);

const asPrices = (prices: readonly TPriceAmounts[]): TMarketplacePrice[] => [
	...A.map(
		prices,
		(price: TPriceAmounts): TMarketplacePrice => ({
			...price,
			id: price.option,
			productId: "product",
			updatedAt: 0,
		}),
	),
];

describe("publish guard", (): void => {
	it("lists every missing piece per option", (): void => {
		const readiness = optionReadiness(NOTHING, []);
		expect(readinessOf(readiness, PURCHASE_OPTION.DESIGN)?.gaps).toEqual([
			OPTION_GAP.FIGMA_STATUS,
			OPTION_GAP.DESIGN_FILE,
			OPTION_GAP.PRICE,
		]);
		expect(readinessOf(readiness, PURCHASE_OPTION.BUNDLE)?.gaps).toEqual([
			OPTION_GAP.FIGMA_STATUS,
			OPTION_GAP.DESIGN_FILE,
			OPTION_GAP.SOURCE_STATUS,
			OPTION_GAP.SOURCE_FILE,
			OPTION_GAP.PRICE,
		]);
		expect(isPublishable(NOTHING, [])).toBe(false);
	});

	it("agrees with the storefront purchasability rule", (): void => {
		const cases: [TPricingAssets, TPriceAmounts[]][] = [
			[READY, ALL_PRICES],
			[READY, []],
			[{ ...READY, sourceObjectKey: null }, ALL_PRICES],
			[{ ...READY, figmaStatus: ASSET_STATUS.REVIEW }, ALL_PRICES],
			[NOTHING, ALL_PRICES],
		];
		A.forEach(cases, ([assets, prices]): void => {
			A.forEach(PURCHASE_OPTIONS, (option: TPurchaseOption): void => {
				expect(
					readinessOf(optionReadiness(assets, prices), option)?.purchasable,
				).toBe(isOptionPurchasable(assets, asPrices(prices), option));
			});
		});
	});

	it("allows publishing once one option is purchasable", (): void => {
		const designOnly = {
			...NOTHING,
			figmaStatus: ASSET_STATUS.AVAILABLE,
			designObjectKey: "products/a/design-1.fig",
		};
		expect(isPublishable(designOnly, [ALL_PRICES[0] as TPriceAmounts])).toBe(
			true,
		);
		expect(isPublishable(designOnly, [ALL_PRICES[1] as TPriceAmounts])).toBe(
			false,
		);
	});

	it("refuses a publish with an explanation and lets drafts through", (): void => {
		expect((): void =>
			assertStatusAllowed(PRODUCT_STATUS.DRAFT, NOTHING, []),
		).not.toThrow();
		expect((): void =>
			assertStatusAllowed(PRODUCT_STATUS.PUBLISHED, READY, ALL_PRICES),
		).not.toThrow();
		try {
			assertStatusAllowed(PRODUCT_STATUS.PUBLISHED, NOTHING, ALL_PRICES);
			expect.unreachable();
		} catch (error) {
			expect(error).toMatchObject({
				status: HTTP_STATUS.BAD_REQUEST,
				fields: {
					status: MARKETPLACE_MESSAGE.ADMIN_ERROR.PUBLISH_BLOCKED_FIELD,
				},
			});
			const message = (error as Error).message;
			expect(message).toBe(
				publishBlockExplanation(optionReadiness(NOTHING, ALL_PRICES)),
			);
			expect(message).toContain(
				MARKETPLACE_MESSAGE.ADMIN_ERROR.GAP_DESIGN_FILE,
			);
			expect(message).toContain(
				MARKETPLACE_MESSAGE.ADMIN_ERROR.GAP_SOURCE_STATUS,
			);
			expect(message).not.toContain(MARKETPLACE_MESSAGE.ADMIN_ERROR.GAP_PRICE);
		}
	});

	it("blocks removing the last deliverable file of a published product", (): void => {
		const sourceOnly = { ...READY, figmaStatus: ASSET_STATUS.PENDING };
		expect(
			assetRemovalBlocked(
				PRODUCT_STATUS.PUBLISHED,
				sourceOnly,
				ALL_PRICES,
				ADMIN_UPLOAD_KIND.SOURCE,
			),
		).toBe(true);
		expect(
			assetRemovalBlocked(
				PRODUCT_STATUS.PUBLISHED,
				READY,
				ALL_PRICES,
				ADMIN_UPLOAD_KIND.SOURCE,
			),
		).toBe(false);
		expect(
			assetRemovalBlocked(
				PRODUCT_STATUS.DRAFT,
				sourceOnly,
				ALL_PRICES,
				ADMIN_UPLOAD_KIND.SOURCE,
			),
		).toBe(false);
	});
});
