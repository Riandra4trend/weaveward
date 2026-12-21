import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { HTTP_STATUS } from "@/shared/http";
import {
	ENTITLEMENT_STATUS,
	ORDER_STATUS,
	PURCHASE_OPTION,
} from "../constants";
import { listOrderEntitlements } from "../repository/entitlements";
import type { TMarketplaceEntitlement } from "../schema/fulfilment";
import type { TMarketplaceOrder } from "../schema/order";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import {
	DESIGN_LINE,
	fixtureOrder,
	fixtureProduct,
	markPaid,
} from "./admin-fixtures";
import { ADMIN_ANALYTICS } from "./constants";
import { isDateRangeValid, orderDateRange } from "./order-schema";
import { listAdminOrders, refundOrder } from "./orders";

const DAY = ADMIN_ANALYTICS.DAY_MS;

const numbers = (orders: readonly TMarketplaceOrder[]): string[] => [
	...A.map(orders, (order: TMarketplaceOrder): string => order.orderNumber),
];

describe("admin orders", (): void => {
	it("refunds a paid order and revokes every entitlement", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const product = await fixtureProduct(db, "refund-me", TEST_NOW);
		const order = await fixtureOrder(
			db,
			product,
			"WW-1",
			"buyer@example.com",
			null,
			[DESIGN_LINE, { ...DESIGN_LINE, option: PURCHASE_OPTION.BUNDLE }],
			TEST_NOW,
		);
		const granted = await markPaid(db, order, TEST_NOW);
		expect(A.length(granted)).toBe(3);
		const result = await refundOrder(db, order.orderNumber, "", TEST_NOW + 10);
		expect(result.revoked).toBe(3);
		expect(result.order.status).toBe(ORDER_STATUS.REFUNDED);
		expect(result.order.paidAt).toBe(TEST_NOW);
		const entitlements = await listOrderEntitlements(db, order.id);
		expect(
			A.every(
				entitlements,
				(entitlement: TMarketplaceEntitlement): boolean =>
					entitlement.status === ENTITLEMENT_STATUS.REVOKED &&
					entitlement.revokeReason ===
						MARKETPLACE_MESSAGE.ADMIN_ERROR.REFUND_REASON_DEFAULT,
			),
		).toBe(true);
		await expect(
			refundOrder(db, order.orderNumber, "again", TEST_NOW + 20),
		).rejects.toMatchObject({ status: HTTP_STATUS.CONFLICT });
	});

	it("refuses to refund an order that is not paid", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const product = await fixtureProduct(db, "pending", TEST_NOW);
		const order = await fixtureOrder(
			db,
			product,
			"WW-2",
			"a@example.com",
			null,
			[DESIGN_LINE],
			TEST_NOW,
		);
		await expect(
			refundOrder(db, order.orderNumber, "", TEST_NOW),
		).rejects.toMatchObject({
			status: HTTP_STATUS.CONFLICT,
			message: MARKETPLACE_MESSAGE.ADMIN_ERROR.REFUND_NOT_PAID,
		});
		await expect(
			refundOrder(db, "WW-missing", "", TEST_NOW),
		).rejects.toMatchObject({ status: HTTP_STATUS.NOT_FOUND });
	});

	it("filters by status, search and Jakarta date range", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const product = await fixtureProduct(db, "listed", TEST_NOW);
		const first = await fixtureOrder(
			db,
			product,
			"WW-A",
			"ana@example.com",
			null,
			[DESIGN_LINE],
			TEST_NOW,
		);
		await fixtureOrder(
			db,
			product,
			"WW-B",
			"budi@example.com",
			null,
			[DESIGN_LINE],
			TEST_NOW + 3 * DAY,
		);
		await markPaid(db, first, TEST_NOW);
		expect(numbers((await listAdminOrders(db, {})).items)).toEqual([
			"WW-B",
			"WW-A",
		]);
		expect(
			numbers((await listAdminOrders(db, { status: ORDER_STATUS.PAID })).items),
		).toEqual(["WW-A"]);
		expect(
			numbers((await listAdminOrders(db, { search: "budi" })).items),
		).toEqual(["WW-B"]);
		expect(
			numbers((await listAdminOrders(db, { search: "ww-a" })).items),
		).toEqual(["WW-A"]);
		const firstDay = new Date(TEST_NOW + ADMIN_ANALYTICS.UTC_OFFSET_MS)
			.toISOString()
			.slice(0, 10);
		expect(
			numbers(
				(await listAdminOrders(db, { from: firstDay, to: firstDay })).items,
			),
		).toEqual(["WW-A"]);
		expect(
			(await listAdminOrders(db, { status: "bogus" as never })).total,
		).toBe(2);
	});

	it("validates the date range", (): void => {
		const range = orderDateRange("2026-01-02", "2026-01-02");
		expect(range.toMs).toBe((range.fromMs ?? 0) + DAY);
		expect(isDateRangeValid(range)).toBe(true);
		expect(isDateRangeValid(orderDateRange("2026-01-03", "2026-01-02"))).toBe(
			false,
		);
		expect(orderDateRange(undefined, undefined)).toEqual({
			fromMs: null,
			toMs: null,
		});
	});
});
