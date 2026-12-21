import { match } from "ts-pattern";
import { logger } from "@/lib/logger";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_LOG_EVENT,
	ORDER_STATUS,
	type TOrderStatus,
} from "../constants";
import { marketplaceNotFound } from "../errors";
import { revokeOrderEntitlements } from "../repository/entitlements";
import { getOrderById } from "../repository/orders";
import type { TFulfilmentDeps } from "./deps";
import { sendClosedOrderNotice } from "./notices";
import { fulfilPaidOrder } from "./paid";

const REVOKE_REASON_PREFIX = "order_";

const revokeAfterReversal = async (
	deps: TFulfilmentDeps,
	orderId: string,
	previous: TOrderStatus,
	status: TOrderStatus,
	now: number,
): Promise<void> => {
	if (previous !== ORDER_STATUS.PAID) {
		return;
	}
	const revoked = await revokeOrderEntitlements(
		deps.db,
		orderId,
		`${REVOKE_REASON_PREFIX}${status}`,
		now,
	);
	logger.info(MARKETPLACE_LOG_EVENT.ENTITLEMENT_REVOKED, {
		orderId,
		revoked,
		status,
	});
};

export const handleStatusChange = async (
	deps: TFulfilmentDeps,
	orderId: string,
	previous: TOrderStatus,
	now: number,
): Promise<void> => {
	const order = await getOrderById(deps.db, orderId);
	if (!order) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.ORDER_NOT_FOUND);
	}
	if (order.status === previous) {
		return;
	}
	await match(order.status)
		.with(
			ORDER_STATUS.PAID,
			(): Promise<void> => fulfilPaidOrder(deps, order.id, now),
		)
		.with(
			ORDER_STATUS.FAILED,
			ORDER_STATUS.EXPIRED,
			(status): Promise<void> =>
				sendClosedOrderNotice(deps, order.id, status, now),
		)
		.with(
			ORDER_STATUS.REFUNDED,
			ORDER_STATUS.CANCELLED,
			(status): Promise<void> =>
				revokeAfterReversal(deps, order.id, previous, status, now),
		)
		.with(ORDER_STATUS.PENDING, (): Promise<void> => Promise.resolve())
		.exhaustive();
};
