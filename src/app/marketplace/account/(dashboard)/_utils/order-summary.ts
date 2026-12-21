import { A, O, pipe } from "@mobily/ts-belt";
import type { TAccountOrder } from "@/lib/marketplace/account/types";
import { ORDER_STATUS } from "@/lib/marketplace/constants/order";
import type { TMarketplaceOrderItem } from "@/lib/marketplace/schema/order";
import { MARKETPLACE_MESSAGE } from "@/messages";

const ORDERS = MARKETPLACE_MESSAGE.ACCOUNT_ORDERS;
const SUMMARY_SEPARATOR = " ";

export type TOrderSummary = {
	headline: string;
	count: string;
	awaitingPayment: boolean;
};

export const orderSummary = (order: TAccountOrder): TOrderSummary => {
	const others = A.length(order.items) - 1;
	const first = pipe(
		A.head(order.items),
		O.map((item: TMarketplaceOrderItem): string => item.productName),
		O.getWithDefault<string>(order.orderNumber),
	);
	return {
		headline:
			others > 0
				? A.join([first, ORDERS.ORDER_MORE_ITEMS(others)], SUMMARY_SEPARATOR)
				: first,
		count: ORDERS.ORDER_ITEMS(
			A.reduce(
				order.items,
				0,
				(total: number, item: TMarketplaceOrderItem): number =>
					total + item.quantity,
			),
		),
		awaitingPayment: order.status === ORDER_STATUS.PENDING,
	};
};
