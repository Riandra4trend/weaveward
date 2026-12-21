import { A, type O } from "@mobily/ts-belt";
import { logger } from "@/lib/logger";
import {
	DELIVERY_CHANNEL,
	DELIVERY_KIND,
	ENTITLEMENT_STATUS,
	MARKETPLACE_LOG_EVENT,
	ORDER_STATUS,
	type TEntitlementKind,
} from "../constants";
import { entitlementKindsFor } from "../delivery-files";
import { listOrderDeliveries } from "../repository/deliveries";
import {
	createEntitlements,
	grantEntitlement,
} from "../repository/entitlements";
import type {
	TEntitlementInput,
	TMarketplaceDelivery,
	TMarketplaceEntitlement,
} from "../schema/fulfilment";
import type { TMarketplaceOrderItem } from "../schema/order";
import type { TFulfilmentDeps } from "./deps";
import { sendFileEmail } from "./file-email";
import { sendReceipt } from "./notices";
import { loadOrderContext, type TOrderContext } from "./order-context";
import { settleDownloads } from "./downloads";
import {
	entitlementDeliveryKind,
	fileDeliveryKind,
	isDeliveryDone,
} from "./outcome";
import { notifyMissingFiles } from "./owner";
import { ensureEntitlementDelivery, ensureOrderDelivery } from "./queries";

const entitlementInputs = (context: TOrderContext): TEntitlementInput[] => [
	...A.flat(
		A.map(
			context.items,
			(item: TMarketplaceOrderItem): readonly TEntitlementInput[] =>
				A.map(
					entitlementKindsFor(item.option),
					(kind: TEntitlementKind): TEntitlementInput => ({
						customerId: context.order.customerId,
						email: context.order.email,
						orderItemId: item.id,
						productId: item.productId,
						kind,
					}),
				),
		),
	),
];

const grantPending = (
	deps: TFulfilmentDeps,
	entitlements: readonly TMarketplaceEntitlement[],
	now: number,
): Promise<TMarketplaceEntitlement[]> =>
	Promise.all(
		A.map(
			entitlements,
			async (
				entitlement: TMarketplaceEntitlement,
			): Promise<TMarketplaceEntitlement> => {
				if (entitlement.status !== ENTITLEMENT_STATUS.PENDING) {
					return entitlement;
				}
				const granted = await grantEntitlement(deps.db, entitlement.id, now);
				logger.info(MARKETPLACE_LOG_EVENT.ENTITLEMENT_GRANTED, {
					entitlementId: granted.id,
					kind: granted.kind,
				});
				return granted;
			},
		),
	);

const orderLevel = (
	deliveries: readonly TMarketplaceDelivery[],
	receipt: boolean,
): O.Option<TMarketplaceDelivery> =>
	A.find(
		deliveries,
		(value: TMarketplaceDelivery): boolean =>
			value.entitlementId === null &&
			value.channel === DELIVERY_CHANNEL.EMAIL &&
			(value.kind === DELIVERY_KIND.RECEIPT) === receipt,
	);

export const fulfilPaidOrder = async (
	deps: TFulfilmentDeps,
	orderId: string,
	now: number,
): Promise<void> => {
	const context = await loadOrderContext(deps, orderId);
	if (context.order.status !== ORDER_STATUS.PAID) {
		return;
	}
	const created = await createEntitlements(
		deps.db,
		entitlementInputs(context),
		now,
	);
	const entitlements = A.filter(
		await grantPending(deps, created, now),
		(value: TMarketplaceEntitlement): boolean =>
			value.status === ENTITLEMENT_STATUS.GRANTED,
	);
	await ensureOrderDelivery(
		deps.db,
		context.order.id,
		DELIVERY_KIND.RECEIPT,
		now,
	);
	await ensureOrderDelivery(
		deps.db,
		context.order.id,
		fileDeliveryKind(
			A.map(
				entitlements,
				(value: TMarketplaceEntitlement): TEntitlementKind => value.kind,
			),
		),
		now,
	);
	for (const entitlement of entitlements) {
		await ensureEntitlementDelivery(
			deps.db,
			entitlement.id,
			entitlementDeliveryKind(entitlement.kind),
			now,
		);
	}
	const deliveries = await listOrderDeliveries(deps.db, context.order.id);
	const missing = await settleDownloads(
		deps,
		context,
		entitlements,
		deliveries,
		now,
	);
	const receipt = orderLevel(deliveries, true);
	if (receipt && !isDeliveryDone(receipt)) {
		await sendReceipt(deps, context, receipt, now);
	}
	const files = orderLevel(deliveries, false);
	if (files && !isDeliveryDone(files)) {
		await sendFileEmail(deps, context, entitlements, files, now);
	}
	await notifyMissingFiles(deps, context, missing, context.order.id, now);
	logger.info(MARKETPLACE_LOG_EVENT.ORDER_FULFILLED, {
		orderId: context.order.id,
		entitlements: A.length(entitlements),
		missingFiles: A.length(missing),
	});
};
