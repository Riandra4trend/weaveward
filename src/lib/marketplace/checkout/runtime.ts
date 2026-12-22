import "server-only";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_ORDER_PARAM } from "@/shared/marketplace-routes";
import { optionalCustomerSession } from "../auth/current-customer";
import { marketplaceDatabase } from "../database";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceEnvironment } from "../environment";
import { marketplaceNotFound } from "../errors";
import { handleOrderStatusChange, sendOrderConfirmation } from "../fulfilment";
import { midtransConfigFrom } from "../payments/config";
import type { TPaymentContext } from "../payments/types";
import { listOrderDeliveries } from "../repository/deliveries";
import { getOrderWithItems } from "../repository/orders";
import { canViewOrder, type TOrderViewer } from "./order-access";
import { orderEmailSent, orderView, type TOrderView } from "./order-view";
import type { TCheckoutContext } from "./start-checkout";

export const marketplaceOrderSecret = (): string =>
	marketplaceEnvironment().env.MARKETPLACE_ORDER_SECRET ?? "";

export const marketplacePaymentContext = async (
	now: number,
): Promise<TPaymentContext> => ({
	db: await marketplaceDatabase(),
	config: midtransConfigFrom(marketplaceEnvironment().env),
	fetcher: (input: string, init: RequestInit): Promise<Response> =>
		fetch(input, init),
	onStatusChange: handleOrderStatusChange,
	now,
});

export const marketplaceCheckoutContext = async (
	request: Request,
	now: number,
): Promise<TCheckoutContext> => {
	const configuredSite = marketplaceEnvironment().env.NEXT_PUBLIC_SITE_URL;
	return {
		...(await marketplacePaymentContext(now)),
		orderSecret: marketplaceOrderSecret(),
		siteOrigin: new URL(configuredSite || request.url).origin,
		onSnapReady: sendOrderConfirmation,
	};
};

export const requestOrderViewer = async (
	request: Request,
): Promise<TOrderViewer> => {
	const session = await optionalCustomerSession(request);
	return {
		customerId: session?.customer.id ?? null,
		accessToken: new URL(request.url).searchParams.get(
			MARKETPLACE_ORDER_PARAM.ACCESS,
		),
	};
};

export const findViewableOrder = async (
	db: TMarketplaceDatabase,
	orderNumber: string,
	viewer: TOrderViewer,
	now: number,
): Promise<TOrderView | null> => {
	const order = await getOrderWithItems(db, orderNumber);
	if (
		!order ||
		!(await canViewOrder(order, viewer, marketplaceOrderSecret()))
	) {
		return null;
	}
	return orderView(
		order,
		viewer.customerId !== null && viewer.customerId === order.customerId,
		orderEmailSent(await listOrderDeliveries(db, order.id)),
		now,
	);
};

export const readViewableOrder = async (
	db: TMarketplaceDatabase,
	orderNumber: string,
	viewer: TOrderViewer,
	now: number,
): Promise<TOrderView> => {
	const view = await findViewableOrder(db, orderNumber, viewer, now);
	if (!view) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.ORDER_NOT_FOUND);
	}
	return view;
};
