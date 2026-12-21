import { describe, expect, it } from "vitest";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { DISCOUNT_KIND } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import type {
	TDiscountInputValues,
	TMarketplaceDiscount,
} from "../schema/commerce";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import {
	createDiscount,
	getDiscountByCode,
	listDiscounts,
	redeemDiscount,
	updateDiscount,
	validateDiscountCode,
} from "./discounts";

const HOUR = 3_600_000;
const SUBTOTAL = 1_000_000;

const discountValues = (
	overrides: Partial<TDiscountInputValues>,
): TDiscountInputValues => ({
	code: "launch10",
	kind: DISCOUNT_KIND.PERCENT,
	value: 1000,
	...overrides,
});

const seedDiscount = async (
	db: TMarketplaceDatabase,
	overrides: Partial<TDiscountInputValues>,
): Promise<TMarketplaceDiscount> =>
	createDiscount(db, discountValues(overrides), TEST_NOW);

describe("discounts repository", (): void => {
	it("stores codes upper case and finds them case-insensitively", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const created = await seedDiscount(db, {});
		expect(created).toMatchObject({
			code: "LAUNCH10",
			description: "",
			minSubtotalIdr: 0,
			maxRedemptions: null,
			redemptions: 0,
			active: true,
		});
		expect((await getDiscountByCode(db, "launch10"))?.id).toBe(created.id);
		expect((await getDiscountByCode(db, "LaUnCh10"))?.id).toBe(created.id);
		expect(await listDiscounts(db)).toHaveLength(1);
		const valid = await validateDiscountCode(
			db,
			"launch10",
			SUBTOTAL,
			TEST_NOW,
		);
		expect(valid.id).toBe(created.id);
	});

	it("rejects duplicate codes on create and update", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		await seedDiscount(db, {});
		const other = await seedDiscount(db, { code: "OTHER" });
		await expect(seedDiscount(db, { code: "Launch10" })).rejects.toThrow(
			MARKETPLACE_MESSAGE.ERROR.DISCOUNT_CODE_IN_USE,
		);
		await expect(
			updateDiscount(db, other.id, discountValues({}), TEST_NOW),
		).rejects.toThrow(MARKETPLACE_MESSAGE.ERROR.DISCOUNT_CODE_IN_USE);
		const updated = await updateDiscount(
			db,
			other.id,
			discountValues({ code: "other", kind: DISCOUNT_KIND.FIXED, value: 5000 }),
			TEST_NOW + 1,
		);
		expect(updated).toMatchObject({
			kind: DISCOUNT_KIND.FIXED,
			value: 5000,
			updatedAt: TEST_NOW + 1,
		});
	});

	it("rejects unknown codes", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		await expect(
			validateDiscountCode(db, "nothing", SUBTOTAL, TEST_NOW),
		).rejects.toThrow(MARKETPLACE_MESSAGE.ERROR.DISCOUNT_NOT_FOUND);
	});

	it.each([
		[{ active: false }, MARKETPLACE_MESSAGE.ERROR.DISCOUNT_INACTIVE],
		[
			{ startsAt: TEST_NOW + HOUR },
			MARKETPLACE_MESSAGE.ERROR.DISCOUNT_NOT_STARTED,
		],
		[{ endsAt: TEST_NOW }, MARKETPLACE_MESSAGE.ERROR.DISCOUNT_EXPIRED],
		[
			{ minSubtotalIdr: SUBTOTAL + 1 },
			MARKETPLACE_MESSAGE.ERROR.DISCOUNT_MINIMUM,
		],
	])(
		"rejects %o",
		async (overrides: Partial<TDiscountInputValues>, message: string): Promise<void> => {
			const db = await openMarketplaceTestDatabase();
			await seedDiscount(db, overrides);
			await expect(
				validateDiscountCode(db, "launch10", SUBTOTAL, TEST_NOW),
			).rejects.toThrow(message);
		},
	);

	it("caps redemptions and then rejects the code as exhausted", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		await seedDiscount(db, { maxRedemptions: 2 });
		expect(await redeemDiscount(db, "launch10", TEST_NOW)).toBe(true);
		expect(await redeemDiscount(db, "LAUNCH10", TEST_NOW)).toBe(true);
		expect(await redeemDiscount(db, "launch10", TEST_NOW)).toBe(false);
		expect((await getDiscountByCode(db, "launch10"))?.redemptions).toBe(2);
		await expect(
			validateDiscountCode(db, "launch10", SUBTOTAL, TEST_NOW),
		).rejects.toThrow(MARKETPLACE_MESSAGE.ERROR.DISCOUNT_EXHAUSTED);
	});

	it("redeems uncapped codes without limit", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		await seedDiscount(db, {});
		expect(await redeemDiscount(db, "launch10", TEST_NOW)).toBe(true);
		expect(await redeemDiscount(db, "missing", TEST_NOW)).toBe(false);
	});
});
