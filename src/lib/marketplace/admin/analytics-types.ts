import type { TLicenseTier, TPurchaseOption } from "../constants";
import type { TMarketplaceOrder } from "../schema/order";
import type { TRevenueDay, TStatusCount } from "./analytics-aggregate";

export type TRevenueTotals = {
	todayIdr: number;
	weekIdr: number;
	monthIdr: number;
	allTimeIdr: number;
	paidOrders: number;
	averageOrderIdr: number;
};

export type TSalesSlice<TKey extends string> = {
	key: TKey;
	label: string;
	revenueIdr: number;
	units: number;
};

export type TReviewItem = {
	id: string;
	slug: string;
	name: string;
	reviewNotes: string;
	updatedAt: number;
};

export type TAdminOverview = {
	revenue: TRevenueTotals;
	statuses: TStatusCount[];
	revenueByDay: TRevenueDay[];
	topProducts: TSalesSlice<string>[];
	byOption: TSalesSlice<TPurchaseOption>[];
	byLicense: TSalesSlice<TLicenseTier>[];
	recentOrders: TMarketplaceOrder[];
	failedDeliveries: number;
	reviewQueue: TReviewItem[];
	reviewQueueTotal: number;
	storedBytes: number;
};
