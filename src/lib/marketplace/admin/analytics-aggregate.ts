import { A, D, O } from "@mobily/ts-belt";
import { ORDER_STATUSES, type TOrderStatus } from "../constants";
import { ADMIN_ANALYTICS } from "./constants";

export type TDayRevenueRow = {
	day: number;
	revenue_idr: number;
	orders: number;
};

export type TRevenueDay = {
	dayStart: number;
	revenueIdr: number;
	orders: number;
};

export type TStatusCountRow = {
	status: TOrderStatus;
	total: number;
};

export type TStatusCount = {
	status: TOrderStatus;
	total: number;
};

export const dayIndex = (ms: number): number =>
	Math.floor((ms + ADMIN_ANALYTICS.UTC_OFFSET_MS) / ADMIN_ANALYTICS.DAY_MS);

export const dayStart = (index: number): number =>
	index * ADMIN_ANALYTICS.DAY_MS - ADMIN_ANALYTICS.UTC_OFFSET_MS;

export const windowStart = (now: number, days: number): number =>
	dayStart(dayIndex(now) - days + 1);

export const fillRevenueDays = (
	rows: readonly TDayRevenueRow[],
	now: number,
	days: number,
): TRevenueDay[] => {
	const first = dayIndex(now) - days + 1;
	return [
		...A.makeWithIndex(days, (offset: number): TRevenueDay => {
			const index = first + offset;
			const row = A.find(
				rows,
				(entry: TDayRevenueRow): boolean => entry.day === index,
			);
			return {
				dayStart: dayStart(index),
				revenueIdr: O.mapWithDefault(
					row,
					0,
					(entry: TDayRevenueRow): number => entry.revenue_idr,
				),
				orders: O.mapWithDefault(
					row,
					0,
					(entry: TDayRevenueRow): number => entry.orders,
				),
			};
		}),
	];
};

export const statusCounts = (
	rows: readonly TStatusCountRow[],
): TStatusCount[] => {
	const totals = D.fromPairs(
		A.map(rows, (row: TStatusCountRow): readonly [string, number] => [
			row.status,
			row.total,
		]),
	);
	return [
		...A.map(
			ORDER_STATUSES,
			(status: TOrderStatus): TStatusCount => ({
				status,
				total: D.get(totals, status) ?? 0,
			}),
		),
	];
};

export const averageOrderValue = (
	revenueIdr: number,
	orders: number,
): number => (orders > 0 ? Math.round(revenueIdr / orders) : 0);

export const shareOf = (part: number, whole: number): number =>
	whole > 0 ? part / whole : 0;
