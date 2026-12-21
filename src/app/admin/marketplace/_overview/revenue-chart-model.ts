import { A } from "@mobily/ts-belt";
import type { TRevenueDay } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	fillTemplate,
	formatIdr,
	formatNumber,
	formatShortDay,
} from "../_utils/format";

const M = MARKETPLACE_MESSAGE.ADMIN_OVERVIEW;

export const CHART = {
	WIDTH: 720,
	HEIGHT: 240,
	TOP: 28,
	BOTTOM: 28,
	SIDE: 8,
	GAP: 4,
	TICK_EVERY: 7,
	PEAK_Y: 14,
	TICK_OFFSET: 8,
	TITLE_ID: "revenue-chart-title",
	DESC_ID: "revenue-chart-desc",
} as const;

export type TChartBar = {
	key: number;
	x: number;
	y: number;
	width: number;
	height: number;
	center: number;
	tick: string | null;
	title: string;
};

export type TRevenueChartModel = {
	bars: readonly TChartBar[];
	baseline: number;
	peakLabel: string;
	description: string;
};

const EMPTY_DAY: TRevenueDay = { dayStart: 0, revenueIdr: 0, orders: 0 };

export const revenueChartModel = (
	days: readonly TRevenueDay[],
): TRevenueChartModel => {
	const count = Math.max(1, A.length(days));
	const slot = (CHART.WIDTH - CHART.SIDE * 2) / count;
	const plotHeight = CHART.HEIGHT - CHART.TOP - CHART.BOTTOM;
	const baseline = CHART.TOP + plotHeight;
	const best = A.reduce(
		days,
		A.head(days) ?? EMPTY_DAY,
		(top: TRevenueDay, day: TRevenueDay): TRevenueDay =>
			day.revenueIdr > top.revenueIdr ? day : top,
	);
	const total = A.reduce(
		days,
		0,
		(sum: number, day: TRevenueDay): number => sum + day.revenueIdr,
	);
	const peak = best.revenueIdr;
	const bars = A.mapWithIndex(
		days,
		(index: number, day: TRevenueDay): TChartBar => {
			const height = peak > 0 ? (day.revenueIdr / peak) * plotHeight : 0;
			const x = CHART.SIDE + index * slot + CHART.GAP / 2;
			return {
				key: day.dayStart,
				x,
				y: baseline - height,
				width: slot - CHART.GAP,
				height,
				center: x + (slot - CHART.GAP) / 2,
				tick:
					index % CHART.TICK_EVERY === 0 ? formatShortDay(day.dayStart) : null,
				title: fillTemplate(M.CHART_BAR, {
					day: formatShortDay(day.dayStart),
					revenue: formatIdr(day.revenueIdr),
					orders: formatNumber(day.orders),
				}),
			};
		},
	);
	return {
		bars,
		baseline,
		peakLabel: formatIdr(peak),
		description: fillTemplate(M.CHART_DESCRIPTION, {
			total: formatIdr(total),
			days: A.length(days),
			best: formatIdr(peak),
			day: formatShortDay(best.dayStart),
		}),
	};
};
