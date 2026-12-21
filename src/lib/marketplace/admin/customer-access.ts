import { S } from "@mobily/ts-belt";
import { z } from "zod";
import { CUSTOMER_STATUS, ORDER_STATUS, type TOrderStatus } from "../constants";
import type { TMarketplaceCustomerSummary } from "../schema/account";
import type { TMarketplaceEntitlement } from "../schema/fulfilment";
import type { TMarketplaceOrder } from "../schema/order";
import { ADMIN_PAGING } from "./constants";

const REASON_MAX = 500;

export type TAdminEntitlement = TMarketplaceEntitlement & {
	productName: string;
	productSlug: string;
	orderNumber: string;
	orderStatus: TOrderStatus;
};

export type TAdminCustomerDetail = {
	customer: TMarketplaceCustomerSummary;
	orders: TMarketplaceOrder[];
	entitlements: TAdminEntitlement[];
	activeSessions: number;
};

export const ENTITLEMENT_ACTION = {
	GRANT: "grant",
	REVOKE: "revoke",
} as const;

export type TEntitlementAction =
	(typeof ENTITLEMENT_ACTION)[keyof typeof ENTITLEMENT_ACTION];

export const customerStatusInputSchema = z.object({
	status: z.enum(CUSTOMER_STATUS),
});

export type TCustomerStatusInput = z.infer<typeof customerStatusInputSchema>;

export const entitlementActionSchema = z.object({
	action: z.enum(ENTITLEMENT_ACTION),
	reason: z.string().trim().max(REASON_MAX).default(""),
});

export type TEntitlementActionInput = z.infer<typeof entitlementActionSchema>;

export const entitlementBelongsTo = (
	entitlement: Pick<TMarketplaceEntitlement, "customerId" | "email">,
	customer: Pick<TMarketplaceCustomerSummary, "id" | "email">,
): boolean =>
	entitlement.customerId === customer.id ||
	(entitlement.customerId === null &&
		S.toLowerCase(entitlement.email) === S.toLowerCase(customer.email));

export const canGrantForOrder = (orderStatus: TOrderStatus): boolean =>
	orderStatus === ORDER_STATUS.PAID;

export const adminCustomerQuerySchema = z.object({
	search: z.string().trim().max(ADMIN_PAGING.SEARCH_MAX).catch("").default(""),
	status: z.enum(CUSTOMER_STATUS).optional().catch(undefined),
	page: z.coerce
		.number()
		.int()
		.min(1)
		.catch(ADMIN_PAGING.FIRST_PAGE)
		.default(ADMIN_PAGING.FIRST_PAGE),
});

export type TAdminCustomerQueryInput = z.input<typeof adminCustomerQuerySchema>;
