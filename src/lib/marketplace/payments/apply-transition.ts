import { match } from "ts-pattern";
import { logger } from "@/lib/logger";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_LOG_EVENT, ORDER_STATUS } from "../constants";
import { marketplacePaymentError } from "../errors";
import { ORDER_TRANSITION_KIND, type TOrderTransition } from "../order-status";
import { redeemDiscount } from "../repository/discounts";
import { getOrderById, updateOrderPayment } from "../repository/orders";
import type { TMarketplaceOrder } from "../schema/order";
import { PAYMENT_OUTCOME } from "./constants";
import type { TPaymentContext, TPaymentDetails, TPaymentResult } from "./types";

const NO_PAYMENT_DETAILS: TPaymentDetails = {
	paymentType: null,
	transactionId: null,
	transactionStatus: null,
	fraudStatus: null,
};

const revertTransition = async (
	context: TPaymentContext,
	order: TMarketplaceOrder,
	transition: TOrderTransition,
	cause: unknown,
): Promise<never> => {
	await updateOrderPayment(
		context.db,
		order.orderNumber,
		transition.to,
		{ ...NO_PAYMENT_DETAILS, status: transition.from, paidAt: null },
		context.now,
	);
	logger.error(MARKETPLACE_LOG_EVENT.FULFILMENT_FAILED, {
		orderNumber: order.orderNumber,
		from: transition.from,
		to: transition.to,
		error: cause,
	});
	throw cause;
};

const redeemOrderDiscount = async (
	context: TPaymentContext,
	order: TMarketplaceOrder,
): Promise<void> => {
	if (order.discountCode === null) {
		return;
	}
	const redeemed = await redeemDiscount(
		context.db,
		order.discountCode,
		context.now,
	);
	if (!redeemed) {
		logger.warn(MARKETPLACE_LOG_EVENT.DISCOUNT_REDEEM_FAILED, {
			orderNumber: order.orderNumber,
			discountCode: order.discountCode,
		});
	}
};

const applyChange = async (
	context: TPaymentContext,
	order: TMarketplaceOrder,
	transition: TOrderTransition,
	details: TPaymentDetails,
): Promise<TPaymentResult> => {
	const paid = transition.to === ORDER_STATUS.PAID;
	const updated = await updateOrderPayment(
		context.db,
		order.orderNumber,
		transition.from,
		{ ...details, status: transition.to, paidAt: paid ? context.now : null },
		context.now,
	);
	if (!updated) {
		throw marketplacePaymentError(MARKETPLACE_MESSAGE.ERROR.ORDER_CONFLICT);
	}
	logger.info(MARKETPLACE_LOG_EVENT.ORDER_STATUS_CHANGED, {
		orderNumber: order.orderNumber,
		from: transition.from,
		to: transition.to,
		paymentType: details.paymentType,
	});
	await context
		.onStatusChange(context.db, order.id, transition.from, context.now)
		.catch(
			(cause: unknown): Promise<never> =>
				revertTransition(context, order, transition, cause),
		);
	if (paid) {
		await redeemOrderDiscount(context, order);
	}
	return {
		outcome: PAYMENT_OUTCOME.APPLIED,
		order: await getOrderById(context.db, order.id),
	};
};

const refreshDetails = async (
	context: TPaymentContext,
	order: TMarketplaceOrder,
	details: TPaymentDetails,
): Promise<TPaymentResult> => {
	await updateOrderPayment(
		context.db,
		order.orderNumber,
		order.status,
		{ ...details, status: order.status, paidAt: null },
		context.now,
	);
	return {
		outcome: PAYMENT_OUTCOME.UNCHANGED,
		order: await getOrderById(context.db, order.id),
	};
};

export const applyOrderTransition = (
	context: TPaymentContext,
	order: TMarketplaceOrder,
	transition: TOrderTransition,
	details: TPaymentDetails,
): Promise<TPaymentResult> =>
	match(transition.kind)
		.with(
			ORDER_TRANSITION_KIND.APPLY,
			(): Promise<TPaymentResult> =>
				applyChange(context, order, transition, details),
		)
		.with(
			ORDER_TRANSITION_KIND.UNCHANGED,
			(): Promise<TPaymentResult> => refreshDetails(context, order, details),
		)
		.with(ORDER_TRANSITION_KIND.IGNORED, (): Promise<TPaymentResult> => {
			logger.info(MARKETPLACE_LOG_EVENT.ORDER_TRANSITION_IGNORED, {
				orderNumber: order.orderNumber,
				status: order.status,
				transactionStatus: details.transactionStatus,
			});
			return Promise.resolve({ outcome: PAYMENT_OUTCOME.IGNORED, order });
		})
		.exhaustive();
