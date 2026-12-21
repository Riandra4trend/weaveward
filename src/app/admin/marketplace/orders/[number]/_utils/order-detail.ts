import { A, type O } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import type {
	TMarketplaceDelivery,
	TMarketplaceEmailLog,
	TMarketplaceOrder,
	TMarketplaceOrderItem,
} from "@/lib/marketplace";
import {
	ADMIN_API_SEGMENT,
	adminApiPath,
} from "@/lib/marketplace/admin/api-route";
import {
	DELIVERY_CHANNEL,
	DELIVERY_KIND,
	DELIVERY_STATUS,
	PAYMENT_EVENT_ORIGIN,
	type TDeliveryChannel,
	type TDeliveryStatus,
	type TPaymentEventOrigin,
} from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	fillTemplate,
	formatBytes,
	formatIdr,
	formatMultiplier,
} from "../../../_utils/format";

const M = MARKETPLACE_MESSAGE.ADMIN_ORDERS;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;
const JSON_INDENT = 2;
const DISCOUNT_SIGN = "-";

export type TResendBody = {
	deliveryId: string;
};

export const prettyJson = (raw: string): string => {
	try {
		return JSON.stringify(JSON.parse(raw), null, JSON_INDENT);
	} catch {
		return raw;
	}
};

export const orderResendPath = (orderNumber: string): string =>
	adminApiPath(ADMIN_API_SEGMENT.ORDERS, orderNumber, ADMIN_API_SEGMENT.RESEND);

export const orderRefundPath = (orderNumber: string): string =>
	adminApiPath(ADMIN_API_SEGMENT.ORDERS, orderNumber, ADMIN_API_SEGMENT.REFUND);

export const resendBody = (delivery: TMarketplaceDelivery): TResendBody => ({
	deliveryId: delivery.id,
});

export const itemLicenseText = (item: TMarketplaceOrderItem): string =>
	fillTemplate(M.LICENSE_WITH_MULTIPLIER, {
		name: item.licenseName,
		multiplier: formatMultiplier(item.multiplierBp),
	});

export const discountLabel = (order: TMarketplaceOrder): string =>
	order.discountCode
		? fillTemplate(M.DISCOUNT_WITH_CODE, { code: order.discountCode })
		: M.DISCOUNT;

export const discountAmountText = (order: TMarketplaceOrder): string =>
	order.discountIdr > 0
		? `${DISCOUNT_SIGN}${formatIdr(order.discountIdr)}`
		: formatIdr(0);

export const grossAmountText = (grossAmount: string | null): string => {
	const amount = Number(grossAmount);
	return grossAmount === null || Number.isNaN(amount)
		? (grossAmount ?? SHELL.EMPTY_VALUE)
		: formatIdr(amount);
};

export const attachmentsText = (email: TMarketplaceEmailLog): string =>
	email.attachmentCount === 0
		? SHELL.NONE
		: fillTemplate(M.ATTACHMENTS_VALUE, {
				count: email.attachmentCount,
				size: formatBytes(email.attachmentBytes),
			});

export const receiptDelivery = (
	deliveries: readonly TMarketplaceDelivery[],
): O.Option<TMarketplaceDelivery> =>
	A.find(
		deliveries,
		(delivery: TMarketplaceDelivery): boolean =>
			delivery.kind === DELIVERY_KIND.RECEIPT,
	);

export const filesDelivery = (
	deliveries: readonly TMarketplaceDelivery[],
): O.Option<TMarketplaceDelivery> =>
	A.find(
		deliveries,
		(delivery: TMarketplaceDelivery): boolean =>
			delivery.channel === DELIVERY_CHANNEL.EMAIL &&
			delivery.kind !== DELIVERY_KIND.RECEIPT,
	);

export const deliveryActionLabel = (status: TDeliveryStatus): string =>
	status === DELIVERY_STATUS.FAILED ? M.RETRY : M.RESEND;

export const channelLabel = (channel: TDeliveryChannel): string =>
	match(channel)
		.with(DELIVERY_CHANNEL.EMAIL, (): string => SHELL.CHANNEL_EMAIL)
		.with(DELIVERY_CHANNEL.DOWNLOAD, (): string => SHELL.CHANNEL_DOWNLOAD)
		.exhaustive();

export const paymentOriginLabel = (origin: TPaymentEventOrigin): string =>
	match(origin)
		.with(
			PAYMENT_EVENT_ORIGIN.NOTIFICATION,
			(): string => M.ORIGIN_NOTIFICATION,
		)
		.with(PAYMENT_EVENT_ORIGIN.STATUS_SYNC, (): string => M.ORIGIN_STATUS_SYNC)
		.exhaustive();
