import { A } from "@mobily/ts-belt";
import { ORDER_STATUS } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { listCustomerOrders, listOrderItems } from "../repository/orders";
import { listPaymentEvents } from "../repository/payment-events";
import type {
	TMarketplaceOrder,
	TMarketplacePaymentEvent,
} from "../schema/order";
import type {
	TAccountOrder,
	TAccountPayment,
	TAccountPaymentEvent,
} from "./types";

export const listAccountOrders = async (
	db: TMarketplaceDatabase,
	customerId: string,
): Promise<TAccountOrder[]> => {
	const orders = await listCustomerOrders(db, customerId);
	return Promise.all(
		A.map(
			orders,
			async (order: TMarketplaceOrder): Promise<TAccountOrder> => ({
				...order,
				items: await listOrderItems(db, order.id),
			}),
		),
	);
};

const toPaymentEvent = (
	event: TMarketplacePaymentEvent,
): TAccountPaymentEvent => ({
	id: event.id,
	transactionStatus: event.transactionStatus,
	paymentType: event.paymentType,
	createdAt: event.createdAt,
});

export const listAccountPayments = async (
	db: TMarketplaceDatabase,
	customerId: string,
): Promise<TAccountPayment[]> => {
	const orders = await listCustomerOrders(db, customerId);
	return Promise.all(
		A.map(
			orders,
			async (order: TMarketplaceOrder): Promise<TAccountPayment> => ({
				orderNumber: order.orderNumber,
				status: order.status,
				totalIdr: order.totalIdr,
				paymentType: order.paymentType,
				paidAt: order.paidAt,
				createdAt: order.createdAt,
				events: [
					...A.map(
						await listPaymentEvents(db, order.orderNumber),
						toPaymentEvent,
					),
				],
			}),
		),
	);
};

export const listAccountReceipts = async (
	db: TMarketplaceDatabase,
	customerId: string,
): Promise<TAccountOrder[]> => [
	...A.filter(
		await listAccountOrders(db, customerId),
		(order: TAccountOrder): boolean =>
			order.status === ORDER_STATUS.PAID ||
			order.status === ORDER_STATUS.REFUNDED,
	),
];
