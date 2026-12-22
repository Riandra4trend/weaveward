import { D, O, pipe } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { site } from "@/content/site";
import type { TOrderView } from "@/lib/marketplace/checkout/order-view";
import {
	ORDER_STATUS,
	type TOrderStatus,
} from "@/lib/marketplace/constants/order";
import {
	FREE_ORDER_PAYMENT_TYPE,
	MIDTRANS_PAYMENT_TYPE,
} from "@/lib/marketplace/payments/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";

const RECEIPT = MARKETPLACE_MESSAGE.RECEIPT;
const PAYMENT = MARKETPLACE_MESSAGE.PAYMENT;
const ORDER_TIME_ZONE = "Asia/Jakarta";

const DATE_FORMAT = new Intl.DateTimeFormat(site.locale, {
	dateStyle: "medium",
	timeStyle: "short",
	timeZone: ORDER_TIME_ZONE,
});

export const formatOrderDate = (timestamp: number): string =>
	DATE_FORMAT.format(new Date(timestamp));

export const ORDER_TONE = {
	POSITIVE: "positive",
	NEUTRAL: "neutral",
	NEGATIVE: "negative",
} as const;

export type TOrderTone = (typeof ORDER_TONE)[keyof typeof ORDER_TONE];

export type TOrderStatusCopy = {
	headline: string;
	body: string;
	payment: string;
	tone: TOrderTone;
};

const paidBody = (order: TOrderView): string =>
	match([order.owned, order.emailSent])
		.with([true, true], (): string => RECEIPT.BODY_PAID_OWNER)
		.with([false, true], (): string => RECEIPT.BODY_PAID_GUEST(order.email))
		.with([true, false], (): string => RECEIPT.BODY_PAID_OWNER_UNSENT)
		.otherwise((): string => RECEIPT.BODY_PAID_GUEST_UNSENT(order.email));

export const deliveryDetail = (order: TOrderView): string =>
	match(order.status)
		.with(ORDER_STATUS.PAID, (): string =>
			order.emailSent
				? RECEIPT.STEP_DELIVERY_DONE
				: RECEIPT.STEP_DELIVERY_UNSENT,
		)
		.with(ORDER_STATUS.PENDING, (): string => RECEIPT.STEP_DELIVERY_WAITING)
		.otherwise((): string => RECEIPT.STEP_DELIVERY_STOPPED);

export const orderStatusCopy = (order: TOrderView): TOrderStatusCopy =>
	match(order.status)
		.with(
			ORDER_STATUS.PENDING,
			(): TOrderStatusCopy => ({
				headline: RECEIPT.HEADLINE_PENDING,
				body: RECEIPT.BODY_PENDING,
				payment: RECEIPT.STEP_PAYMENT_PENDING,
				tone: ORDER_TONE.NEUTRAL,
			}),
		)
		.with(
			ORDER_STATUS.PAID,
			(): TOrderStatusCopy => ({
				headline: RECEIPT.HEADLINE_PAID,
				body: paidBody(order),
				payment: RECEIPT.STEP_PAYMENT_DONE,
				tone: ORDER_TONE.POSITIVE,
			}),
		)
		.with(
			ORDER_STATUS.FAILED,
			(): TOrderStatusCopy => ({
				headline: RECEIPT.HEADLINE_FAILED,
				body: RECEIPT.BODY_FAILED,
				payment: RECEIPT.STEP_PAYMENT_FAILED,
				tone: ORDER_TONE.NEGATIVE,
			}),
		)
		.with(
			ORDER_STATUS.EXPIRED,
			(): TOrderStatusCopy => ({
				headline: RECEIPT.HEADLINE_EXPIRED,
				body: RECEIPT.BODY_EXPIRED,
				payment: RECEIPT.STEP_PAYMENT_EXPIRED,
				tone: ORDER_TONE.NEGATIVE,
			}),
		)
		.with(
			ORDER_STATUS.CANCELLED,
			(): TOrderStatusCopy => ({
				headline: RECEIPT.HEADLINE_CANCELLED,
				body: RECEIPT.BODY_CANCELLED,
				payment: RECEIPT.STEP_PAYMENT_CANCELLED,
				tone: ORDER_TONE.NEGATIVE,
			}),
		)
		.with(
			ORDER_STATUS.REFUNDED,
			(): TOrderStatusCopy => ({
				headline: RECEIPT.HEADLINE_REFUNDED,
				body: RECEIPT.BODY_REFUNDED,
				payment: RECEIPT.STEP_PAYMENT_REFUNDED,
				tone: ORDER_TONE.NEUTRAL,
			}),
		)
		.exhaustive();

const PAYMENT_TYPE_LABEL: Readonly<Record<string, string>> = {
	[MIDTRANS_PAYMENT_TYPE.CARD]: PAYMENT.TYPE_CARD,
	[MIDTRANS_PAYMENT_TYPE.BANK_TRANSFER]: PAYMENT.TYPE_BANK_TRANSFER,
	[MIDTRANS_PAYMENT_TYPE.ECHANNEL]: PAYMENT.TYPE_ECHANNEL,
	[MIDTRANS_PAYMENT_TYPE.QRIS]: PAYMENT.TYPE_QRIS,
	[MIDTRANS_PAYMENT_TYPE.GOPAY]: PAYMENT.TYPE_GOPAY,
	[MIDTRANS_PAYMENT_TYPE.SHOPEEPAY]: PAYMENT.TYPE_SHOPEEPAY,
	[MIDTRANS_PAYMENT_TYPE.DANA]: PAYMENT.TYPE_DANA,
	[FREE_ORDER_PAYMENT_TYPE]: PAYMENT.TYPE_FREE,
};

export const paymentTypeLabel = (paymentType: string | null): string =>
	paymentType === null
		? PAYMENT.TYPE_NONE
		: pipe(
				D.get(PAYMENT_TYPE_LABEL, paymentType),
				O.getWithDefault<string>(PAYMENT.TYPE_OTHER),
			);

export const isOrderClosed = (status: TOrderStatus): boolean =>
	status === ORDER_STATUS.FAILED ||
	status === ORDER_STATUS.EXPIRED ||
	status === ORDER_STATUS.CANCELLED;
