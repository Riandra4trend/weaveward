import type { TRevenueTotals } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { formatIdr, formatNumber } from "../_utils/format";

const M = MARKETPLACE_MESSAGE.ADMIN_OVERVIEW;

export type TStatItem = {
	label: string;
	value: string;
	hint: string;
};

export const overviewStatItems = (
	revenue: TRevenueTotals,
): readonly TStatItem[] => [
	{
		label: M.REVENUE_TODAY,
		value: formatIdr(revenue.todayIdr),
		hint: M.STAT_HINT_JAKARTA,
	},
	{
		label: M.REVENUE_WEEK,
		value: formatIdr(revenue.weekIdr),
		hint: M.STAT_HINT_JAKARTA,
	},
	{
		label: M.REVENUE_MONTH,
		value: formatIdr(revenue.monthIdr),
		hint: M.STAT_HINT_JAKARTA,
	},
	{
		label: M.REVENUE_ALL_TIME,
		value: formatIdr(revenue.allTimeIdr),
		hint: M.STAT_HINT_PAID,
	},
	{
		label: M.PAID_ORDERS,
		value: formatNumber(revenue.paidOrders),
		hint: M.STAT_HINT_COUNT,
	},
	{
		label: M.AVERAGE_ORDER,
		value: formatIdr(revenue.averageOrderIdr),
		hint: M.STAT_HINT_PAID,
	},
];
