import { A } from "@mobily/ts-belt";
import { ENTITLEMENT_STATUS, ORDER_STATUS } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { listAccountOrders } from "./orders";
import { listAccountPurchases, listAccountReleases } from "./purchases";
import type {
	TAccountOrder,
	TAccountOverview,
	TAccountPurchase,
} from "./types";

const RECENT_LIMIT = 3;

const countOrders = (
	orders: readonly TAccountOrder[],
	status: string,
): number =>
	A.length(
		A.filter(
			orders,
			(order: TAccountOrder): boolean => order.status === status,
		),
	);

export const loadAccountOverview = async (
	db: TMarketplaceDatabase,
	customerId: string,
): Promise<TAccountOverview> => {
	const [orders, purchases, releases] = await Promise.all([
		listAccountOrders(db, customerId),
		listAccountPurchases(db, customerId),
		listAccountReleases(db, customerId),
	]);
	const ready = A.filter(
		purchases,
		(purchase: TAccountPurchase): boolean =>
			purchase.status === ENTITLEMENT_STATUS.GRANTED && purchase.fileAvailable,
	);
	return {
		orderCount: A.length(orders),
		paidOrderCount: countOrders(orders, ORDER_STATUS.PAID),
		pendingOrderCount: countOrders(orders, ORDER_STATUS.PENDING),
		purchaseCount: A.length(purchases),
		readyDownloadCount: A.length(ready),
		releaseCount: A.length(releases),
		recentOrders: [...A.take(orders, RECENT_LIMIT)],
		recentPurchases: [...A.take(ready, RECENT_LIMIT)],
	};
};
