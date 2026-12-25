import { A } from "@mobily/ts-belt";
import {
	DELIVERY_STATUS,
	ORDER_STATUS,
	PRODUCT_STATUS,
	type TLicenseTier,
	type TPurchaseOption,
} from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { listOrders } from "../repository/orders";
import type { TCountRow } from "../repository/shared";
import { readStoredBytes } from "../storage/usage";
import {
	averageOrderValue,
	fillRevenueDays,
	statusCounts,
	type TDayRevenueRow,
	type TRevenueDay,
	type TStatusCountRow,
	windowStart,
} from "./analytics-aggregate";
import type {
	TAdminOverview,
	TReviewItem,
	TRevenueTotals,
	TSalesSlice,
} from "./analytics-types";
import { ADMIN_ANALYTICS } from "./constants";

type TTotalsRow = {
	today_idr: number;
	week_idr: number;
	month_idr: number;
	all_time_idr: number;
	paid_orders: number;
};

type TSliceRow = {
	key: string;
	label: string;
	revenue_idr: number;
	units: number;
};

type TReviewRow = {
	id: string;
	slug: string;
	name: string;
	review_notes: string;
	updated_at: number;
};

const PAID_ITEMS =
	"FROM mp_order_items i JOIN mp_orders o ON o.id = i.order_id WHERE o.status = ?";

const SQL = {
	TOTALS:
		"SELECT COALESCE(SUM(CASE WHEN paid_at >= ? THEN total_idr ELSE 0 END), 0) AS today_idr, COALESCE(SUM(CASE WHEN paid_at >= ? THEN total_idr ELSE 0 END), 0) AS week_idr, COALESCE(SUM(CASE WHEN paid_at >= ? THEN total_idr ELSE 0 END), 0) AS month_idr, COALESCE(SUM(total_idr), 0) AS all_time_idr, COUNT(*) AS paid_orders FROM mp_orders WHERE status = ?",
	STATUSES: "SELECT status, COUNT(*) AS total FROM mp_orders GROUP BY status",
	BY_DAY: `SELECT CAST((paid_at + ${ADMIN_ANALYTICS.UTC_OFFSET_MS}) / ${ADMIN_ANALYTICS.DAY_MS} AS INTEGER) AS day, SUM(total_idr) AS revenue_idr, COUNT(*) AS orders FROM mp_orders WHERE status = ? AND paid_at >= ? GROUP BY day`,
	TOP_PRODUCTS: `SELECT i.product_id AS key, MAX(i.product_name) AS label, SUM(i.line_total_idr) AS revenue_idr, SUM(i.quantity) AS units ${PAID_ITEMS} GROUP BY i.product_id ORDER BY revenue_idr DESC, units DESC LIMIT ?`,
	BY_OPTION: `SELECT i.option AS key, i.option AS label, SUM(i.line_total_idr) AS revenue_idr, SUM(i.quantity) AS units ${PAID_ITEMS} GROUP BY i.option ORDER BY revenue_idr DESC`,
	BY_LICENSE: `SELECT i.license_tier AS key, MAX(i.license_name) AS label, SUM(i.line_total_idr) AS revenue_idr, SUM(i.quantity) AS units ${PAID_ITEMS} GROUP BY i.license_tier ORDER BY revenue_idr DESC`,
	FAILED_DELIVERIES:
		"SELECT COUNT(*) AS total FROM mp_deliveries WHERE status = ?",
	REVIEW_COUNT:
		"SELECT COUNT(*) AS total FROM mp_products WHERE status = ? AND review_notes <> ''",
	REVIEW_QUEUE:
		"SELECT id, slug, name, review_notes, updated_at FROM mp_products WHERE status = ? AND review_notes <> '' ORDER BY updated_at DESC, slug LIMIT ?",
} as const;

const toSlice = <TKey extends string>(row: TSliceRow): TSalesSlice<TKey> => ({
	key: row.key as TKey,
	label: row.label,
	revenueIdr: row.revenue_idr,
	units: row.units,
});

const slices = async <TKey extends string>(
	db: TMarketplaceDatabase,
	sql: string,
	...values: number[]
): Promise<TSalesSlice<TKey>[]> => {
	const rows = await db
		.prepare(sql)
		.bind(ORDER_STATUS.PAID, ...values)
		.all<TSliceRow>();
	return [...A.map(rows.results, (row: TSliceRow) => toSlice<TKey>(row))];
};

export const revenueTotals = async (
	db: TMarketplaceDatabase,
	now: number,
): Promise<TRevenueTotals> => {
	const row = await db
		.prepare(SQL.TOTALS)
		.bind(
			windowStart(now, 1),
			windowStart(now, ADMIN_ANALYTICS.WEEK_DAYS),
			windowStart(now, ADMIN_ANALYTICS.MONTH_DAYS),
			ORDER_STATUS.PAID,
		)
		.first<TTotalsRow>();
	const allTimeIdr = row?.all_time_idr ?? 0;
	const paidOrders = row?.paid_orders ?? 0;
	return {
		todayIdr: row?.today_idr ?? 0,
		weekIdr: row?.week_idr ?? 0,
		monthIdr: row?.month_idr ?? 0,
		allTimeIdr,
		paidOrders,
		averageOrderIdr: averageOrderValue(allTimeIdr, paidOrders),
	};
};

export const revenueByDay = async (
	db: TMarketplaceDatabase,
	now: number,
	days: number,
): Promise<TRevenueDay[]> => {
	const rows = await db
		.prepare(SQL.BY_DAY)
		.bind(ORDER_STATUS.PAID, windowStart(now, days))
		.all<TDayRevenueRow>();
	return fillRevenueDays(rows.results, now, days);
};

const countOf = async (
	db: TMarketplaceDatabase,
	sql: string,
	status: string,
): Promise<number> =>
	(await db.prepare(sql).bind(status).first<TCountRow>())?.total ?? 0;

const reviewQueue = async (
	db: TMarketplaceDatabase,
): Promise<TReviewItem[]> => {
	const rows = await db
		.prepare(SQL.REVIEW_QUEUE)
		.bind(PRODUCT_STATUS.DRAFT, ADMIN_ANALYTICS.REVIEW_QUEUE)
		.all<TReviewRow>();
	return [
		...A.map(
			rows.results,
			(row: TReviewRow): TReviewItem => ({
				id: row.id,
				slug: row.slug,
				name: row.name,
				reviewNotes: row.review_notes,
				updatedAt: row.updated_at,
			}),
		),
	];
};

export const adminOverview = async (
	db: TMarketplaceDatabase,
	now: number,
): Promise<TAdminOverview> => {
	const statuses = await db.prepare(SQL.STATUSES).all<TStatusCountRow>();
	return {
		revenue: await revenueTotals(db, now),
		statuses: statusCounts(statuses.results),
		revenueByDay: await revenueByDay(db, now, ADMIN_ANALYTICS.CHART_DAYS),
		topProducts: await slices(
			db,
			SQL.TOP_PRODUCTS,
			ADMIN_ANALYTICS.TOP_PRODUCTS,
		),
		byOption: await slices<TPurchaseOption>(db, SQL.BY_OPTION),
		byLicense: await slices<TLicenseTier>(db, SQL.BY_LICENSE),
		recentOrders: (
			await listOrders(db, { page: 1, pageSize: ADMIN_ANALYTICS.RECENT_ORDERS })
		).items,
		failedDeliveries: await countOf(
			db,
			SQL.FAILED_DELIVERIES,
			DELIVERY_STATUS.FAILED,
		),
		reviewQueue: await reviewQueue(db),
		reviewQueueTotal: await countOf(db, SQL.REVIEW_COUNT, PRODUCT_STATUS.DRAFT),
		storedBytes: await readStoredBytes(db),
	};
};
