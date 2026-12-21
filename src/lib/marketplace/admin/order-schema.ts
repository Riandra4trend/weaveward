import { z } from "zod";
import { ORDER_STATUS } from "../constants";
import type {
	TMarketplaceEmailLog,
	TMarketplaceDelivery,
	TMarketplaceEntitlement,
} from "../schema/fulfilment";
import type {
	TMarketplaceOrderWithItems,
	TMarketplacePaymentEvent,
} from "../schema/order";
import { dayIndex, dayStart } from "./analytics-aggregate";
import { ADMIN_PAGING } from "./constants";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const DATE_ONLY = z.string().regex(DATE_PATTERN);
const REASON_MAX = 500;

export const adminOrderQuerySchema = z.object({
	status: z.enum(ORDER_STATUS).optional().catch(undefined),
	search: z.string().trim().max(ADMIN_PAGING.SEARCH_MAX).catch("").default(""),
	from: DATE_ONLY.optional().catch(undefined),
	to: DATE_ONLY.optional().catch(undefined),
	page: z.coerce
		.number()
		.int()
		.min(1)
		.catch(ADMIN_PAGING.FIRST_PAGE)
		.default(ADMIN_PAGING.FIRST_PAGE),
});

export type TAdminOrderQuery = z.infer<typeof adminOrderQuerySchema>;

export type TAdminOrderQueryInput = z.input<typeof adminOrderQuerySchema>;

export type TDateRange = {
	fromMs: number | null;
	toMs: number | null;
};

export const dateInputStart = (value: string): number | null => {
	const parsed = Date.parse(value);
	return Number.isNaN(parsed) ? null : dayStart(dayIndex(parsed));
};

export const orderDateRange = (
	from: string | undefined,
	to: string | undefined,
): TDateRange => {
	const toStart = to ? dateInputStart(to) : null;
	return {
		fromMs: from ? dateInputStart(from) : null,
		toMs: toStart === null ? null : dayStart(dayIndex(toStart) + 1),
	};
};

export const isDateRangeValid = (range: TDateRange): boolean =>
	range.fromMs === null || range.toMs === null || range.fromMs < range.toMs;

export const refundInputSchema = z.object({
	reason: z.string().trim().max(REASON_MAX).default(""),
});

export type TRefundInput = z.infer<typeof refundInputSchema>;

export const resendInputSchema = z.object({
	deliveryId: z.string().min(1),
});

export type TResendInput = z.infer<typeof resendInputSchema>;

export type TAdminOrderDetail = {
	order: TMarketplaceOrderWithItems;
	paymentEvents: TMarketplacePaymentEvent[];
	entitlements: TMarketplaceEntitlement[];
	deliveries: TMarketplaceDelivery[];
	emails: TMarketplaceEmailLog[];
};

export type TRefundResult = {
	order: TMarketplaceOrderWithItems;
	revoked: number;
};
