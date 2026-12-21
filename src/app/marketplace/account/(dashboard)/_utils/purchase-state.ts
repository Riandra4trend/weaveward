import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import type { TAccountPurchase } from "@/lib/marketplace/account/types";
import {
	ENTITLEMENT_KIND,
	ENTITLEMENT_STATUS,
} from "@/lib/marketplace/constants/order";

export const PURCHASE_STATE = {
	READY: "ready",
	PREPARING: "preparing",
	REVOKED: "revoked",
} as const;

export type TPurchaseState =
	(typeof PURCHASE_STATE)[keyof typeof PURCHASE_STATE];

export type TPurchaseGroups = {
	design: readonly TAccountPurchase[];
	source: readonly TAccountPurchase[];
};

export const purchaseState = (purchase: TAccountPurchase): TPurchaseState =>
	match(purchase)
		.with(
			{ status: ENTITLEMENT_STATUS.REVOKED },
			(): TPurchaseState => PURCHASE_STATE.REVOKED,
		)
		.with(
			{ status: ENTITLEMENT_STATUS.GRANTED, fileAvailable: true },
			(): TPurchaseState => PURCHASE_STATE.READY,
		)
		.otherwise((): TPurchaseState => PURCHASE_STATE.PREPARING);

export const readyPurchases = (
	purchases: readonly TAccountPurchase[],
): readonly TAccountPurchase[] =>
	A.filter(
		purchases,
		(purchase: TAccountPurchase): boolean =>
			purchaseState(purchase) === PURCHASE_STATE.READY,
	);

export const groupPurchases = (
	purchases: readonly TAccountPurchase[],
): TPurchaseGroups => ({
	design: A.filter(
		purchases,
		(purchase: TAccountPurchase): boolean =>
			purchase.kind === ENTITLEMENT_KIND.DESIGN,
	),
	source: A.filter(
		purchases,
		(purchase: TAccountPurchase): boolean =>
			purchase.kind === ENTITLEMENT_KIND.SOURCE,
	),
});
