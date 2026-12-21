import { describe, expect, it } from "vitest";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { DISCOUNT_KIND, LICENSE_TIER, PURCHASE_OPTION } from "../constants";
import { createDiscount } from "../repository/discounts";
import { getLicense, updateLicense } from "../repository/licenses";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import { priceOrder, quoteCart } from "./quote";
import { designLine, seedProduct, TEST_PRICES } from "./test-fixtures";

const COMMERCIAL_DESIGN = 673_500;

describe("checkout pricing", (): void => {
	it("recomputes every price from the database and merges duplicate lines", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		await seedProduct(db, "shop", true);
		const priced = await priceOrder(
			db,
			[designLine("shop", 1), designLine("shop", 1)],
			null,
			TEST_NOW,
		);
		expect(priced.lines).toHaveLength(1);
		expect(priced.lines[0]).toMatchObject({
			basePriceIdr: TEST_PRICES.DESIGN,
			multiplierBp: 15_000,
			unitPriceIdr: COMMERCIAL_DESIGN,
			quantity: 2,
			lineTotalIdr: COMMERCIAL_DESIGN * 2,
		});
		expect(priced.subtotalIdr).toBe(COMMERCIAL_DESIGN * 2);
		expect(priced.totalIdr).toBe(COMMERCIAL_DESIGN * 2);
	});

	it("rejects options whose file is not uploaded", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		await seedProduct(db, "shop", false);
		await expect(
			priceOrder(
				db,
				[{ ...designLine("shop", 1), option: PURCHASE_OPTION.SOURCE }],
				null,
				TEST_NOW,
			),
		).rejects.toThrow(MARKETPLACE_MESSAGE.ERROR.OPTION_UNAVAILABLE);
	});

	it("rejects inactive licenses and flags them in the quote", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		await seedProduct(db, "shop", true);
		const license = await getLicense(db, LICENSE_TIER.COMMERCIAL);
		if (!license) throw new Error("missing license");
		await updateLicense(db, { ...license, active: false }, TEST_NOW);
		const quote = await quoteCart(
			db,
			{ items: [designLine("shop", 1)], discountCode: "" },
			TEST_NOW,
		);
		expect(quote.ready).toBe(false);
		expect(quote.lines[0]?.issue).toBe(
			MARKETPLACE_MESSAGE.ERROR.LICENSE_INACTIVE,
		);
		expect(quote.totalIdr).toBe(0);
		await expect(
			priceOrder(db, [designLine("shop", 1)], null, TEST_NOW),
		).rejects.toThrow(MARKETPLACE_MESSAGE.ERROR.LICENSE_INACTIVE);
	});

	it("flags unknown products without failing the quote", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		await seedProduct(db, "shop", true);
		const quote = await quoteCart(
			db,
			{
				items: [designLine("shop", 1), designLine("gone", 1)],
				discountCode: "",
			},
			TEST_NOW,
		);
		expect(quote.ready).toBe(false);
		expect(quote.subtotalIdr).toBe(COMMERCIAL_DESIGN);
		expect(quote.lines[1]?.issue).toBe(
			MARKETPLACE_MESSAGE.ERROR.PRODUCT_NOT_FOUND,
		);
	});

	it("applies a valid discount and reports an invalid one", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		await seedProduct(db, "shop", true);
		await createDiscount(
			db,
			{ code: "launch10", kind: DISCOUNT_KIND.PERCENT, value: 1000 },
			TEST_NOW,
		);
		await createDiscount(
			db,
			{
				code: "big",
				kind: DISCOUNT_KIND.FIXED,
				value: 100_000,
				minSubtotalIdr: 5_000_000,
			},
			TEST_NOW,
		);
		const items = [designLine("shop", 1)];
		const quote = await quoteCart(
			db,
			{ items, discountCode: "launch10" },
			TEST_NOW,
		);
		expect(quote.discount).toEqual({
			code: "LAUNCH10",
			description: "",
			amountIdr: 67_350,
		});
		expect(quote.totalIdr).toBe(COMMERCIAL_DESIGN - 67_350);
		const rejected = await quoteCart(
			db,
			{ items, discountCode: "big" },
			TEST_NOW,
		);
		expect(rejected.discount).toBeNull();
		expect(rejected.discountError).toBe(
			MARKETPLACE_MESSAGE.ERROR.DISCOUNT_MINIMUM,
		);
		expect(rejected.totalIdr).toBe(COMMERCIAL_DESIGN);
		await expect(priceOrder(db, items, "BIG", TEST_NOW)).rejects.toThrow(
			MARKETPLACE_MESSAGE.ERROR.DISCOUNT_MINIMUM,
		);
		const priced = await priceOrder(db, items, "LAUNCH10", TEST_NOW);
		expect(priced).toMatchObject({
			discountCode: "LAUNCH10",
			discountIdr: 67_350,
			totalIdr: COMMERCIAL_DESIGN - 67_350,
		});
	});
});
