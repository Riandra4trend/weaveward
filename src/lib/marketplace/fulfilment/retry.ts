import { MARKETPLACE_MESSAGE } from "@/messages";
import { DELIVERY_KIND, DELIVERY_STATUS, ORDER_STATUS } from "../constants";
import { marketplaceConflict, marketplaceNotFound } from "../errors";
import {
	recordDeliveryAttempt,
	requireDelivery,
} from "../repository/deliveries";
import {
	listOrderEntitlements,
	requireEntitlement,
} from "../repository/entitlements";
import type { TMarketplaceDelivery } from "../schema/fulfilment";
import { grantedFile } from "./access";
import type { TFulfilmentDeps } from "./deps";
import { sendFileEmail } from "./file-email";
import { sendReceipt } from "./notices";
import { loadOrderContext } from "./order-context";
import { FULFILMENT_REASON } from "./outcome";
import { notifyMissingFiles } from "./owner";
import { orderIdOfItem } from "./queries";

const retryEntitlementDelivery = async (
	deps: TFulfilmentDeps,
	delivery: TMarketplaceDelivery,
	entitlementId: string,
	now: number,
): Promise<TMarketplaceDelivery> => {
	const entitlement = await requireEntitlement(deps.db, entitlementId);
	const orderId = await orderIdOfItem(deps.db, entitlement.orderItemId);
	if (!orderId) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.ORDER_NOT_FOUND);
	}
	const context = await loadOrderContext(deps, orderId);
	const product = context.products[entitlement.productId] ?? null;
	if (!grantedFile(entitlement, product)) {
		await notifyMissingFiles(
			deps,
			context,
			[
				{
					productName: product?.name ?? entitlement.productId,
					kind: entitlement.kind,
				},
			],
			`${delivery.id}-${delivery.attempts}`,
			now,
		);
		return recordDeliveryAttempt(
			deps.db,
			delivery.id,
			{ status: DELIVERY_STATUS.MANUAL, error: FULFILMENT_REASON.FILE_MISSING },
			now,
		);
	}
	return sendFileEmail(deps, context, [entitlement], delivery, now);
};

export const retryOrderDelivery = async (
	deps: TFulfilmentDeps,
	deliveryId: string,
	now: number,
): Promise<TMarketplaceDelivery> => {
	const delivery = await requireDelivery(deps.db, deliveryId);
	if (delivery.entitlementId) {
		return retryEntitlementDelivery(
			deps,
			delivery,
			delivery.entitlementId,
			now,
		);
	}
	if (!delivery.orderId) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.DELIVERY_NOT_FOUND);
	}
	const context = await loadOrderContext(deps, delivery.orderId);
	if (context.order.status !== ORDER_STATUS.PAID) {
		throw marketplaceConflict(MARKETPLACE_MESSAGE.ERROR.ORDER_CONFLICT);
	}
	return delivery.kind === DELIVERY_KIND.RECEIPT
		? sendReceipt(deps, context, delivery, now)
		: sendFileEmail(
				deps,
				context,
				await listOrderEntitlements(deps.db, context.order.id),
				delivery,
				now,
			);
};
