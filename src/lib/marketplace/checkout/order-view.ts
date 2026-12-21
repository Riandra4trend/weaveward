import { A } from "@mobily/ts-belt";
import {
	ORDER_STATUS,
	type TLicenseTier,
	type TOrderStatus,
	type TPurchaseOption,
} from "../constants";
import { SNAP_EXPIRY } from "../payments/constants";
import type {
	TMarketplaceOrderItem,
	TMarketplaceOrderWithItems,
} from "../schema/order";

export type TOrderViewItem = {
	id: string;
	productSlug: string;
	productName: string;
	option: TPurchaseOption;
	licenseTier: TLicenseTier;
	licenseName: string;
	unitPriceIdr: number;
	quantity: number;
	lineTotalIdr: number;
};

export type TOrderView = {
	orderNumber: string;
	status: TOrderStatus;
	email: string;
	paymentType: string | null;
	subtotalIdr: number;
	discountIdr: number;
	totalIdr: number;
	discountCode: string | null;
	createdAt: number;
	paidAt: number | null;
	snapToken: string | null;
	redirectUrl: string | null;
	paymentExpiresAt: number;
	owned: boolean;
	items: TOrderViewItem[];
};

const viewItem = (item: TMarketplaceOrderItem): TOrderViewItem => ({
	id: item.id,
	productSlug: item.productSlug,
	productName: item.productName,
	option: item.option,
	licenseTier: item.licenseTier,
	licenseName: item.licenseName,
	unitPriceIdr: item.unitPriceIdr,
	quantity: item.quantity,
	lineTotalIdr: item.lineTotalIdr,
});

export const orderView = (
	order: TMarketplaceOrderWithItems,
	owned: boolean,
	now: number,
): TOrderView => {
	const paymentExpiresAt = order.createdAt + SNAP_EXPIRY.MS;
	const payable =
		order.status === ORDER_STATUS.PENDING && now < paymentExpiresAt;
	return {
		orderNumber: order.orderNumber,
		status: order.status,
		email: order.email,
		paymentType: order.paymentType,
		subtotalIdr: order.subtotalIdr,
		discountIdr: order.discountIdr,
		totalIdr: order.totalIdr,
		discountCode: order.discountCode,
		createdAt: order.createdAt,
		paidAt: order.paidAt,
		snapToken: payable ? order.midtransSnapToken : null,
		redirectUrl: payable ? order.midtransRedirectUrl : null,
		paymentExpiresAt,
		owned,
		items: [...A.map(order.items, viewItem)],
	};
};
