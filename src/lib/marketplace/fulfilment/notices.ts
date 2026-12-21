import { match } from "ts-pattern";
import {
	EMAIL_TEMPLATE,
	ORDER_STATUS,
	type TEmailTemplate,
} from "../constants";
import { sendMarketplaceEmail } from "../email/send";
import {
	orderPendingEmail,
	paymentExpiredEmail,
	paymentFailedEmail,
	receiptEmail,
} from "../email/templates/order";
import type { TEmailContent, TEmailOutcome } from "../email/types";
import type { TMarketplaceDelivery } from "../schema/fulfilment";
import type { TFulfilmentDeps } from "./deps";
import {
	loadOrderContext,
	orderEmailInput,
	type TOrderContext,
} from "./order-context";
import { orderEmailSent } from "./queries";
import { emailIdempotencyKey, recordEmailAttempt } from "./outcome";
import { ROUTE } from "@/shared/routes";

export type TClosedOrderStatus =
	| typeof ORDER_STATUS.FAILED
	| typeof ORDER_STATUS.EXPIRED;

const IDEMPOTENCY_SEPARATOR = "-";

const sendOrderEmail = (
	deps: TFulfilmentDeps,
	context: TOrderContext,
	content: TEmailContent,
	template: TEmailTemplate,
	idempotencyKey: string,
	delivery: TMarketplaceDelivery | null,
	now: number,
): Promise<TEmailOutcome> =>
	sendMarketplaceEmail(
		deps.db,
		{
			...content,
			to: context.order.email,
			template,
			idempotencyKey,
			orderId: context.order.id,
			customerId: context.order.customerId,
			deliveryId: delivery?.id ?? null,
		},
		now,
		deps.mailer,
	);

export const sendReceipt = async (
	deps: TFulfilmentDeps,
	context: TOrderContext,
	delivery: TMarketplaceDelivery,
	now: number,
): Promise<TMarketplaceDelivery> => {
	const outcome = await sendOrderEmail(
		deps,
		context,
		receiptEmail(orderEmailInput(context, context.orderUrl)),
		EMAIL_TEMPLATE.ORDER_RECEIPT,
		emailIdempotencyKey(delivery),
		delivery,
		now,
	);
	return recordEmailAttempt(deps, delivery, outcome, now);
};

export const sendClosedOrderNotice = async (
	deps: TFulfilmentDeps,
	orderId: string,
	status: TClosedOrderStatus,
	now: number,
): Promise<void> => {
	const template = match(status)
		.with(
			ORDER_STATUS.FAILED,
			(): TEmailTemplate => EMAIL_TEMPLATE.PAYMENT_FAILED,
		)
		.with(
			ORDER_STATUS.EXPIRED,
			(): TEmailTemplate => EMAIL_TEMPLATE.PAYMENT_EXPIRED,
		)
		.exhaustive();
	if (await orderEmailSent(deps.db, orderId, template)) {
		return;
	}
	const context = await loadOrderContext(deps, orderId);
	const input = orderEmailInput(
		context,
		`${deps.settings.siteOrigin}${ROUTE.MARKETPLACE}`,
	);
	const content = match(status)
		.with(ORDER_STATUS.FAILED, (): TEmailContent => paymentFailedEmail(input))
		.with(ORDER_STATUS.EXPIRED, (): TEmailContent => paymentExpiredEmail(input))
		.exhaustive();
	await sendOrderEmail(
		deps,
		context,
		content,
		template,
		`${orderId}${IDEMPOTENCY_SEPARATOR}${template}`,
		null,
		now,
	);
};

export const sendPendingOrderNotice = async (
	deps: TFulfilmentDeps,
	orderId: string,
	now: number,
): Promise<void> => {
	if (await orderEmailSent(deps.db, orderId, EMAIL_TEMPLATE.ORDER_PENDING)) {
		return;
	}
	const context = await loadOrderContext(deps, orderId);
	if (context.order.status !== ORDER_STATUS.PENDING) {
		return;
	}
	await sendOrderEmail(
		deps,
		context,
		orderPendingEmail(
			orderEmailInput(
				context,
				context.order.midtransRedirectUrl ?? context.orderUrl,
			),
		),
		EMAIL_TEMPLATE.ORDER_PENDING,
		`${orderId}${IDEMPOTENCY_SEPARATOR}${EMAIL_TEMPLATE.ORDER_PENDING}`,
		null,
		now,
	);
};
