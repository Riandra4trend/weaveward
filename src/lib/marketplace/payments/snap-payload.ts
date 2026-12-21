import { A, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { OPTION_LABEL } from "@/components/marketplace/option-labels";
import type {
	TMarketplaceOrderItem,
	TMarketplaceOrderWithItems,
} from "../schema/order";
import {
	PAYMENT_METHOD,
	SNAP_DISCOUNT_ITEM_ID,
	SNAP_EXPIRY,
	SNAP_ITEM_LIMIT,
	SNAP_PAYMENT,
	type TPaymentMethod,
	type TSnapPayment,
} from "./constants";

export type TSnapItemDetail = {
	id: string;
	price: number;
	quantity: number;
	name: string;
};

export type TSnapTransactionRequest = {
	transaction_details: { order_id: string; gross_amount: number };
	item_details: TSnapItemDetail[];
	customer_details: { first_name: string; email: string };
	enabled_payments: TSnapPayment[];
	callbacks: { finish: string };
	expiry: { unit: string; duration: number };
};

export type TSnapRequestContext = {
	customerName: string;
	paymentMethod: TPaymentMethod;
	danaEnabled: boolean;
	finishUrl: string;
};

export const snapEnabledPayments = (
	method: TPaymentMethod,
	danaEnabled: boolean,
): TSnapPayment[] =>
	match(method)
		.with(PAYMENT_METHOD.QRIS, (): TSnapPayment[] => [SNAP_PAYMENT.QRIS])
		.with(PAYMENT_METHOD.VIRTUAL_ACCOUNT, (): TSnapPayment[] => [
			SNAP_PAYMENT.BCA_VA,
			SNAP_PAYMENT.BNI_VA,
			SNAP_PAYMENT.BRI_VA,
			SNAP_PAYMENT.PERMATA_VA,
			SNAP_PAYMENT.MANDIRI_BILL,
			SNAP_PAYMENT.CIMB_VA,
		])
		.with(PAYMENT_METHOD.EWALLET, (): TSnapPayment[] =>
			danaEnabled
				? [SNAP_PAYMENT.GOPAY, SNAP_PAYMENT.SHOPEEPAY, SNAP_PAYMENT.DANA]
				: [SNAP_PAYMENT.GOPAY, SNAP_PAYMENT.SHOPEEPAY],
		)
		.with(PAYMENT_METHOD.CARD, (): TSnapPayment[] => [SNAP_PAYMENT.CARD])
		.exhaustive();

const limited = (value: string, max: number): string => S.slice(value, 0, max);

const orderItemDetail = (item: TMarketplaceOrderItem): TSnapItemDetail => ({
	id: limited(item.id, SNAP_ITEM_LIMIT.ID_MAX),
	price: item.unitPriceIdr,
	quantity: item.quantity,
	name: limited(
		MARKETPLACE_MESSAGE.PAYMENT.SNAP_ITEM_NAME(
			item.productName,
			OPTION_LABEL[item.option],
			item.licenseName,
		),
		SNAP_ITEM_LIMIT.NAME_MAX,
	),
});

export const snapItemDetails = (
	order: TMarketplaceOrderWithItems,
): TSnapItemDetail[] => {
	const lines = [...A.map(order.items, orderItemDetail)];
	return order.discountIdr > 0
		? [
				...lines,
				{
					id: SNAP_DISCOUNT_ITEM_ID,
					price: -order.discountIdr,
					quantity: 1,
					name: limited(
						MARKETPLACE_MESSAGE.PAYMENT.SNAP_DISCOUNT_NAME(
							order.discountCode ?? "",
						),
						SNAP_ITEM_LIMIT.NAME_MAX,
					),
				},
			]
		: lines;
};

export const itemDetailsTotal = (items: readonly TSnapItemDetail[]): number =>
	A.reduce(
		items,
		0,
		(sum: number, item: TSnapItemDetail): number =>
			sum + item.price * item.quantity,
	);

export const snapTransactionRequest = (
	order: TMarketplaceOrderWithItems,
	context: TSnapRequestContext,
): TSnapTransactionRequest => ({
	transaction_details: {
		order_id: order.orderNumber,
		gross_amount: order.totalIdr,
	},
	item_details: snapItemDetails(order),
	customer_details: {
		first_name: limited(context.customerName, SNAP_ITEM_LIMIT.NAME_MAX),
		email: order.email,
	},
	enabled_payments: snapEnabledPayments(
		context.paymentMethod,
		context.danaEnabled,
	),
	callbacks: { finish: context.finishUrl },
	expiry: { unit: SNAP_EXPIRY.UNIT, duration: SNAP_EXPIRY.DURATION },
});
