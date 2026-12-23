import { A, D } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_ACCOUNT_SECTION,
	marketplaceAccountPath,
	marketplaceOrderPath,
	withOrderAccess,
} from "@/shared/marketplace-routes";
import { createOrderAccessToken } from "../checkout/order-access";
import type { TOrderEmailInput } from "../email/templates/order";
import { marketplaceNotFound } from "../errors";
import { getCustomerById } from "../repository/customers";
import { getOrderById, listOrderItems } from "../repository/orders";
import { getProductById } from "../repository/products";
import type { TMarketplaceOrder, TMarketplaceOrderItem } from "../schema/order";
import type { TMarketplaceProduct } from "../schema/product";
import type { TFulfilmentDeps } from "./deps";

export type TOrderContext = {
	order: TMarketplaceOrder;
	items: TMarketplaceOrderItem[];
	name: string;
	orderUrl: string;
	dashboardUrl: string;
	products: Readonly<Record<string, TMarketplaceProduct>>;
};

const orderUrl = async (
	deps: TFulfilmentDeps,
	orderNumber: string,
): Promise<string> => {
	const token =
		deps.settings.orderSecret === ""
			? null
			: await createOrderAccessToken(orderNumber, deps.settings.orderSecret);
	return `${deps.settings.siteOrigin}${withOrderAccess(marketplaceOrderPath(orderNumber), token)}`;
};

const loadProducts = async (
	deps: TFulfilmentDeps,
	items: readonly TMarketplaceOrderItem[],
): Promise<Record<string, TMarketplaceProduct>> => {
	const ids = A.uniq(
		A.map(items, (item: TMarketplaceOrderItem): string => item.productId),
	);
	const products = await Promise.all(
		A.map(
			ids,
			(id: string): Promise<TMarketplaceProduct | null> =>
				getProductById(deps.db, id),
		),
	);
	return D.fromPairs(
		A.filterMap(
			products,
			(
				product: TMarketplaceProduct | null,
			): [string, TMarketplaceProduct] | undefined =>
				product ? [product.id, product] : undefined,
		),
	);
};

export const loadOrderContext = async (
	deps: TFulfilmentDeps,
	orderId: string,
): Promise<TOrderContext> => {
	const order = await getOrderById(deps.db, orderId);
	if (!order) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.ORDER_NOT_FOUND);
	}
	const items = await listOrderItems(deps.db, order.id);
	const customer = order.customerId
		? await getCustomerById(deps.db, order.customerId)
		: null;
	return {
		order,
		items,
		name: customer?.name ?? "",
		orderUrl: await orderUrl(deps, order.orderNumber),
		dashboardUrl: `${deps.settings.siteOrigin}${marketplaceAccountPath(MARKETPLACE_ACCOUNT_SECTION.PURCHASES)}`,
		products: await loadProducts(deps, items),
	};
};

export const orderEmailInput = (
	context: TOrderContext,
	actionUrl: string,
): TOrderEmailInput => ({
	name: context.name,
	orderNumber: context.order.orderNumber,
	items: context.items,
	subtotalIdr: context.order.subtotalIdr,
	discountIdr: context.order.discountIdr,
	totalIdr: context.order.totalIdr,
	actionUrl,
	orderedAt: context.order.createdAt,
	paidAt: context.order.paidAt,
	paymentType: context.order.paymentType,
});
