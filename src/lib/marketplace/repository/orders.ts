import { A } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import type { TOrderStatus } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceInvalid, marketplaceNotFound } from "../errors";
import {
	orderInputSchema,
	orderListQuerySchema,
	orderPaymentUpdateSchema,
	type TMarketplaceOrder,
	type TMarketplaceOrderItem,
	type TMarketplaceOrderWithItems,
	type TOrderInputValues,
	type TOrderListPage,
	type TOrderListQueryInput,
	type TOrderPaymentUpdate,
} from "../schema/order";
import {
	hasConsistentTotals,
	ORDER_SQL,
	orderInsertStatements,
	orderPaymentValues,
	rethrowOrderConflict,
	type TOrderItemRow,
	type TOrderRow,
	toOrder,
	toOrderItem,
} from "./order-row";
import {
	changedRows,
	containsPattern,
	pageOffset,
	type TCountRow,
} from "./shared";

const getOrderBy = async (
	db: TMarketplaceDatabase,
	sql: string,
	key: string,
): Promise<TMarketplaceOrder | null> => {
	const row = await db.prepare(sql).bind(key).first<TOrderRow>();
	return row ? toOrder(row) : null;
};

export const getOrderById = (
	db: TMarketplaceDatabase,
	id: string,
): Promise<TMarketplaceOrder | null> => getOrderBy(db, ORDER_SQL.BY_ID, id);

export const getOrderByNumber = (
	db: TMarketplaceDatabase,
	orderNumber: string,
): Promise<TMarketplaceOrder | null> =>
	getOrderBy(db, ORDER_SQL.BY_NUMBER, orderNumber);

export const listOrderItems = async (
	db: TMarketplaceDatabase,
	orderId: string,
): Promise<TMarketplaceOrderItem[]> => {
	const rows = await db
		.prepare(ORDER_SQL.ITEMS)
		.bind(orderId)
		.all<TOrderItemRow>();
	return [...A.map(rows.results, toOrderItem)];
};

export const getOrderWithItems = async (
	db: TMarketplaceDatabase,
	orderNumber: string,
): Promise<TMarketplaceOrderWithItems | null> => {
	const order = await getOrderByNumber(db, orderNumber);
	return order ? { ...order, items: await listOrderItems(db, order.id) } : null;
};

export const requireOrderWithItems = async (
	db: TMarketplaceDatabase,
	orderNumber: string,
): Promise<TMarketplaceOrderWithItems> => {
	const order = await getOrderWithItems(db, orderNumber);
	if (!order) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.ORDER_NOT_FOUND);
	}
	return order;
};

export const createOrder = async (
	db: TMarketplaceDatabase,
	values: TOrderInputValues,
	now: number,
): Promise<TMarketplaceOrderWithItems> => {
	const input = orderInputSchema.parse(values);
	if (!hasConsistentTotals(input)) {
		throw marketplaceInvalid(MARKETPLACE_MESSAGE.ERROR.INVALID_INPUT);
	}
	await db
		.batch(orderInsertStatements(db, input, now))
		.catch(rethrowOrderConflict);
	return requireOrderWithItems(db, input.orderNumber);
};

export const listCustomerOrders = async (
	db: TMarketplaceDatabase,
	customerId: string,
): Promise<TMarketplaceOrder[]> => {
	const rows = await db
		.prepare(ORDER_SQL.BY_CUSTOMER)
		.bind(customerId)
		.all<TOrderRow>();
	return [...A.map(rows.results, toOrder)];
};

export const listOrders = async (
	db: TMarketplaceDatabase,
	values: TOrderListQueryInput,
): Promise<TOrderListPage> => {
	const query = orderListQuerySchema.parse(values);
	const pattern = containsPattern(query.search);
	const status = query.status ?? null;
	const filters = [query.search, pattern, pattern, status, status];
	const count = await db
		.prepare(ORDER_SQL.COUNT)
		.bind(...filters)
		.first<TCountRow>();
	const rows = await db
		.prepare(ORDER_SQL.PAGE)
		.bind(...filters, query.pageSize, pageOffset(query.page, query.pageSize))
		.all<TOrderRow>();
	return {
		items: [...A.map(rows.results, toOrder)],
		total: count?.total ?? 0,
		page: query.page,
		pageSize: query.pageSize,
	};
};

export const updateOrderPayment = async (
	db: TMarketplaceDatabase,
	orderNumber: string,
	expectedStatus: TOrderStatus,
	values: TOrderPaymentUpdate,
	now: number,
): Promise<boolean> => {
	const update = orderPaymentUpdateSchema.parse(values);
	const result = await db
		.prepare(ORDER_SQL.PAYMENT)
		.bind(...orderPaymentValues(update), now, orderNumber, expectedStatus)
		.run();
	return changedRows(result) > 0;
};

export const setOrderSnap = async (
	db: TMarketplaceDatabase,
	orderNumber: string,
	snapToken: string,
	redirectUrl: string,
	now: number,
): Promise<void> => {
	const result = await db
		.prepare(ORDER_SQL.SNAP)
		.bind(snapToken, redirectUrl, now, orderNumber)
		.run();
	if (changedRows(result) === 0) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.ORDER_NOT_FOUND);
	}
};

export const claimGuestOrders = async (
	db: TMarketplaceDatabase,
	email: string,
	customerId: string,
	now: number,
): Promise<number> => {
	const result = await db
		.prepare(ORDER_SQL.CLAIM)
		.bind(customerId, now, email)
		.run();
	return changedRows(result);
};
