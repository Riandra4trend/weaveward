import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import {
	DELIVERY_CHANNEL,
	DELIVERY_KIND,
	DELIVERY_STATUS,
	LICENSE_TIER,
	ORDER_STATUS,
	PURCHASE_OPTION,
} from "../constants";
import { createDelivery } from "../repository/deliveries";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import {
	DESIGN_LINE,
	fixtureOrder,
	fixtureProduct,
	markPaid,
} from "./admin-fixtures";
import {
	averageOrderValue,
	dayIndex,
	dayStart,
	fillRevenueDays,
	statusCounts,
	type TRevenueDay,
	type TStatusCount,
	windowStart,
} from "./analytics-aggregate";
import { adminOverview } from "./analytics";
import { ADMIN_ANALYTICS } from "./constants";
import { refundOrder } from "./orders";

const DAY = ADMIN_ANALYTICS.DAY_MS;
const NOW = dayStart(dayIndex(TEST_NOW)) + 12 * 3_600_000;

describe("analytics aggregation", (): void => {
	it("uses Jakarta calendar days", (): void => {
		const midnightJakarta = dayStart(dayIndex(NOW));
		expect(
			new Date(midnightJakarta + ADMIN_ANALYTICS.UTC_OFFSET_MS).getUTCHours(),
		).toBe(0);
		expect(dayIndex(midnightJakarta - 1)).toBe(dayIndex(midnightJakarta) - 1);
		expect(windowStart(NOW, 1)).toBe(midnightJakarta);
		expect(windowStart(NOW, 7)).toBe(midnightJakarta - 6 * DAY);
	});

	it("fills missing days with zero in chronological order", (): void => {
		const today = dayIndex(NOW);
		const days = fillRevenueDays(
			[{ day: today - 1, revenue_idr: 500, orders: 2 }],
			NOW,
			3,
		);
		expect(A.map(days, (day: TRevenueDay): number => day.revenueIdr)).toEqual([
			0, 500, 0,
		]);
		expect(days[0]?.dayStart).toBe(dayStart(today - 2));
	});

	it("counts every status and averages safely", (): void => {
		const counts = statusCounts([{ status: ORDER_STATUS.PAID, total: 3 }]);
		expect(A.length(counts)).toBe(6);
		expect(
			A.find(
				counts,
				(count: TStatusCount): boolean => count.status === ORDER_STATUS.PAID,
			)?.total,
		).toBe(3);
		expect(averageOrderValue(1000, 3)).toBe(333);
		expect(averageOrderValue(1000, 0)).toBe(0);
	});

	it("aggregates paid revenue only, by window, product, option and license", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const product = await fixtureProduct(db, "analytics", TEST_NOW);
		const today = await fixtureOrder(
			db,
			product,
			"WW-T",
			"a@example.com",
			null,
			[
				DESIGN_LINE,
				{
					option: PURCHASE_OPTION.SOURCE,
					license: LICENSE_TIER.COMMERCIAL,
					unitPriceIdr: 300_000,
				},
			],
			NOW,
		);
		const lastWeek = await fixtureOrder(
			db,
			product,
			"WW-W",
			"b@example.com",
			null,
			[DESIGN_LINE],
			NOW,
		);
		const old = await fixtureOrder(
			db,
			product,
			"WW-O",
			"c@example.com",
			null,
			[DESIGN_LINE],
			NOW,
		);
		const refunded = await fixtureOrder(
			db,
			product,
			"WW-R",
			"d@example.com",
			null,
			[DESIGN_LINE],
			NOW,
		);
		await fixtureOrder(
			db,
			product,
			"WW-P",
			"e@example.com",
			null,
			[DESIGN_LINE],
			NOW,
		);
		await markPaid(db, today, NOW - 3_600_000);
		await markPaid(db, lastWeek, NOW - 3 * DAY);
		await markPaid(db, old, NOW - 40 * DAY);
		await markPaid(db, refunded, NOW);
		await refundOrder(db, refunded.orderNumber, "", NOW);
		await createDelivery(
			db,
			{
				orderId: today.id,
				entitlementId: null,
				channel: DELIVERY_CHANNEL.EMAIL,
				kind: DELIVERY_KIND.RECEIPT,
				status: DELIVERY_STATUS.FAILED,
			},
			NOW,
		);

		const overview = await adminOverview(db, NOW);
		expect(overview.revenue).toEqual({
			todayIdr: 400_000,
			weekIdr: 500_000,
			monthIdr: 500_000,
			allTimeIdr: 600_000,
			paidOrders: 3,
			averageOrderIdr: 200_000,
		});
		expect(A.length(overview.revenueByDay)).toBe(ADMIN_ANALYTICS.CHART_DAYS);
		expect(A.last(overview.revenueByDay)?.revenueIdr).toBe(400_000);
		expect(overview.topProducts[0]).toMatchObject({
			key: product.id,
			revenueIdr: 600_000,
			units: 4,
		});
		expect(overview.byOption).toEqual([
			{
				key: PURCHASE_OPTION.SOURCE,
				label: PURCHASE_OPTION.SOURCE,
				revenueIdr: 300_000,
				units: 1,
			},
			{
				key: PURCHASE_OPTION.DESIGN,
				label: PURCHASE_OPTION.DESIGN,
				revenueIdr: 300_000,
				units: 3,
			},
		]);
		expect(A.map(overview.byLicense, (slice): string => slice.key)).toEqual([
			LICENSE_TIER.PERSONAL,
			LICENSE_TIER.COMMERCIAL,
		]);
		expect(overview.failedDeliveries).toBe(1);
		expect(
			A.find(
				overview.statuses,
				(count: TStatusCount): boolean => count.status === ORDER_STATUS.PENDING,
			)?.total,
		).toBe(1);
		expect(A.length(overview.recentOrders)).toBe(5);
	});
});
