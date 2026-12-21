import { A } from "@mobily/ts-belt";
import { logger } from "@/lib/logger";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_LOG_EVENT, ORDER_STATUS } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceConflict, marketplaceInvalid } from "../errors";
import { listOrderDeliveries } from "../repository/deliveries";
import { listEmailLog } from "../repository/email-log";
import {
	listOrderEntitlements,
	revokeOrderEntitlements,
} from "../repository/entitlements";
import { type TOrderRow, toOrder } from "../repository/order-row";
import {
	requireOrderWithItems,
	updateOrderPayment,
} from "../repository/orders";
import { listPaymentEvents } from "../repository/payment-events";
import {
	containsPattern,
	LIKE_ESCAPE_CLAUSE,
	pageOffset,
	type TCountRow,
} from "../repository/shared";
import type { TMarketplaceDelivery } from "../schema/fulfilment";
import type { TOrderListPage } from "../schema/order";
import { ADMIN_PAGING } from "./constants";
import {
	adminOrderQuerySchema,
	isDateRangeValid,
	orderDateRange,
	type TAdminOrderDetail,
	type TAdminOrderQueryInput,
	type TRefundResult,
} from "./order-schema";

const MESSAGE = MARKETPLACE_MESSAGE.ADMIN_ERROR;

const FILTER = `(? IS NULL OR status = ?) AND (? IS NULL OR created_at >= ?) AND (? IS NULL OR created_at < ?) AND (? = '' OR order_number LIKE ? ${LIKE_ESCAPE_CLAUSE} OR email LIKE ? ${LIKE_ESCAPE_CLAUSE})`;

const SQL = {
	COUNT: `SELECT COUNT(*) AS total FROM mp_orders WHERE ${FILTER}`,
	PAGE: `SELECT * FROM mp_orders WHERE ${FILTER} ORDER BY created_at DESC, id LIMIT ? OFFSET ?`,
} as const;

export const listAdminOrders = async (
	db: TMarketplaceDatabase,
	input: TAdminOrderQueryInput,
): Promise<TOrderListPage> => {
	const query = adminOrderQuerySchema.parse(input);
	const range = orderDateRange(query.from, query.to);
	if (!isDateRangeValid(range)) {
		throw marketplaceInvalid(MESSAGE.DATE_RANGE_INVALID);
	}
	const status = query.status ?? null;
	const pattern = containsPattern(query.search);
	const filters = [
		status,
		status,
		range.fromMs,
		range.fromMs,
		range.toMs,
		range.toMs,
		query.search,
		pattern,
		pattern,
	];
	const count = await db
		.prepare(SQL.COUNT)
		.bind(...filters)
		.first<TCountRow>();
	const rows = await db
		.prepare(SQL.PAGE)
		.bind(
			...filters,
			ADMIN_PAGING.PAGE_SIZE,
			pageOffset(query.page, ADMIN_PAGING.PAGE_SIZE),
		)
		.all<TOrderRow>();
	return {
		items: [...A.map(rows.results, toOrder)],
		total: count?.total ?? 0,
		page: query.page,
		pageSize: ADMIN_PAGING.PAGE_SIZE,
	};
};

export const getAdminOrder = async (
	db: TMarketplaceDatabase,
	orderNumber: string,
): Promise<TAdminOrderDetail> => {
	const order = await requireOrderWithItems(db, orderNumber);
	const emails = await listEmailLog(db, {
		orderId: order.id,
		pageSize: ADMIN_PAGING.EMAIL_LOG_FOR_ORDER,
	});
	return {
		order,
		paymentEvents: await listPaymentEvents(db, order.orderNumber),
		entitlements: await listOrderEntitlements(db, order.id),
		deliveries: await listOrderDeliveries(db, order.id),
		emails: emails.items,
	};
};

export const requireOrderDelivery = async (
	db: TMarketplaceDatabase,
	orderNumber: string,
	deliveryId: string,
): Promise<TMarketplaceDelivery> => {
	const order = await requireOrderWithItems(db, orderNumber);
	const delivery = A.find(
		await listOrderDeliveries(db, order.id),
		(candidate: TMarketplaceDelivery): boolean => candidate.id === deliveryId,
	);
	if (!delivery) {
		throw marketplaceInvalid(MESSAGE.DELIVERY_NOT_IN_ORDER);
	}
	return delivery;
};

export const refundOrder = async (
	db: TMarketplaceDatabase,
	orderNumber: string,
	reason: string,
	now: number,
): Promise<TRefundResult> => {
	const order = await requireOrderWithItems(db, orderNumber);
	if (order.status !== ORDER_STATUS.PAID) {
		throw marketplaceConflict(MESSAGE.REFUND_NOT_PAID);
	}
	const applied = await updateOrderPayment(
		db,
		order.orderNumber,
		ORDER_STATUS.PAID,
		{
			status: ORDER_STATUS.REFUNDED,
			paymentType: order.paymentType,
			transactionId: order.midtransTransactionId,
			transactionStatus: order.midtransTransactionStatus,
			fraudStatus: order.midtransFraudStatus,
			paidAt: order.paidAt,
		},
		now,
	);
	if (!applied) {
		throw marketplaceConflict(MARKETPLACE_MESSAGE.ERROR.ORDER_CONFLICT);
	}
	const revoked = await revokeOrderEntitlements(
		db,
		order.id,
		reason || MESSAGE.REFUND_REASON_DEFAULT,
		now,
	);
	logger.info(MARKETPLACE_LOG_EVENT.ORDER_STATUS_CHANGED, {
		orderNumber: order.orderNumber,
		from: ORDER_STATUS.PAID,
		to: ORDER_STATUS.REFUNDED,
		revoked,
	});
	return {
		order: await requireOrderWithItems(db, order.orderNumber),
		revoked,
	};
};
