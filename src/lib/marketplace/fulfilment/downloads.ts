import { A } from "@mobily/ts-belt";
import { DELIVERY_STATUS } from "../constants";
import { recordDeliveryAttempt } from "../repository/deliveries";
import type {
	TMarketplaceDelivery,
	TMarketplaceEntitlement,
} from "../schema/fulfilment";
import { grantedFile } from "./access";
import type { TFulfilmentDeps } from "./deps";
import type { TOrderContext } from "./order-context";
import { FULFILMENT_REASON } from "./outcome";
import type { TMissingFile } from "./owner";

export const settleDownloads = async (
	deps: TFulfilmentDeps,
	context: TOrderContext,
	entitlements: readonly TMarketplaceEntitlement[],
	deliveries: readonly TMarketplaceDelivery[],
	now: number,
): Promise<TMissingFile[]> => {
	const missing: TMissingFile[] = [];
	for (const entitlement of entitlements) {
		const delivery = A.find(
			deliveries,
			(value: TMarketplaceDelivery): boolean =>
				value.entitlementId === entitlement.id &&
				value.status === DELIVERY_STATUS.PENDING,
		);
		if (!delivery) {
			continue;
		}
		const product = context.products[entitlement.productId] ?? null;
		const available = grantedFile(entitlement, product) !== null;
		await recordDeliveryAttempt(
			deps.db,
			delivery.id,
			available
				? { status: DELIVERY_STATUS.SENT, error: null }
				: {
						status: DELIVERY_STATUS.MANUAL,
						error: FULFILMENT_REASON.FILE_MISSING,
					},
			now,
		);
		if (!available) {
			missing.push({
				productName: product?.name ?? entitlement.productId,
				kind: entitlement.kind,
			});
		}
	}
	return missing;
};
