import { logger } from "@/lib/logger";
import { MARKETPLACE_LOG_EVENT } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { claimGuestEntitlements } from "../repository/entitlements";
import { claimGuestOrders } from "../repository/orders";
import type { TMarketplaceCustomerSummary } from "../schema/account";

export type TClaimResult = {
	orders: number;
	entitlements: number;
};

const NOTHING_CLAIMED: TClaimResult = { orders: 0, entitlements: 0 };

export const claimGuestPurchases = async (
	db: TMarketplaceDatabase,
	customer: TMarketplaceCustomerSummary,
	now: number,
): Promise<TClaimResult> => {
	if (customer.emailVerifiedAt === null) {
		return NOTHING_CLAIMED;
	}
	const orders = await claimGuestOrders(db, customer.email, customer.id, now);
	const entitlements = await claimGuestEntitlements(
		db,
		customer.email,
		customer.id,
		now,
	);
	if (orders > 0 || entitlements > 0) {
		logger.info(MARKETPLACE_LOG_EVENT.GUEST_PURCHASES_CLAIMED, {
			customerId: customer.id,
			orders,
			entitlements,
		});
	}
	return { orders, entitlements };
};
