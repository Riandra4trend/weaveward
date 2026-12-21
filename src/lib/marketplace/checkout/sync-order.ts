import "server-only";
import { A } from "@mobily/ts-belt";
import { logger } from "@/lib/logger";
import {
	MARKETPLACE_LOG_EVENT,
	ORDER_STATUS,
	type TOrderStatus,
} from "../constants";
import { syncOrderPayment } from "../payments/notification";
import type { TOrderViewer } from "./order-access";
import type { TOrderView } from "./order-view";
import { marketplacePaymentContext, readViewableOrder } from "./runtime";

export type TOrderSyncResult = {
	order: TOrderView;
	synced: boolean;
};

const SYNCABLE_STATUSES: readonly TOrderStatus[] = [
	ORDER_STATUS.PENDING,
	ORDER_STATUS.FAILED,
	ORDER_STATUS.EXPIRED,
];

export const syncViewableOrder = async (
	orderNumber: string,
	viewer: TOrderViewer,
	now: number,
): Promise<TOrderSyncResult> => {
	const context = await marketplacePaymentContext(now);
	const before = await readViewableOrder(context.db, orderNumber, viewer, now);
	if (!A.includes(SYNCABLE_STATUSES, before.status)) {
		return { order: before, synced: true };
	}
	const synced = await syncOrderPayment(context, orderNumber)
		.then((): boolean => true)
		.catch((error: unknown): boolean => {
			logger.warn(MARKETPLACE_LOG_EVENT.PAYMENT_SYNC_FAILED, {
				orderNumber,
				error,
			});
			return false;
		});
	return {
		order: await readViewableOrder(context.db, orderNumber, viewer, now),
		synced,
	};
};
