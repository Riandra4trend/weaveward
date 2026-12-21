import { logger } from "@/lib/logger";
import { MARKETPLACE_LOG_EVENT, type TPaymentEventOrigin } from "../constants";
import { nextOrderStatus } from "../order-status";
import { getOrderByNumber } from "../repository/orders";
import { recordPaymentEvent } from "../repository/payment-events";
import type { TMarketplaceOrder } from "../schema/order";
import { applyOrderTransition } from "./apply-transition";
import { MIDTRANS_CURRENCY, PAYMENT_OUTCOME } from "./constants";
import type { TMidtransStatus } from "./midtrans-api";
import type { TPaymentContext, TPaymentDetails, TPaymentResult } from "./types";

export type TPaymentSource = {
	origin: TPaymentEventOrigin;
	signatureValid: boolean;
};

const RELEASE_EVENT_SQL =
	"DELETE FROM mp_payment_events WHERE transaction_id = ? AND transaction_status = ?";

export const amountMatches = (
	status: TMidtransStatus,
	order: TMarketplaceOrder,
): boolean =>
	Number(status.gross_amount) === order.totalIdr &&
	(status.currency === undefined || status.currency === MIDTRANS_CURRENCY);

const paymentDetails = (status: TMidtransStatus): TPaymentDetails => ({
	paymentType: status.payment_type ?? null,
	transactionId: status.transaction_id,
	transactionStatus: status.transaction_status,
	fraudStatus: status.fraud_status ?? null,
});

const recordEvent = (
	context: TPaymentContext,
	status: TMidtransStatus,
	source: TPaymentSource,
): Promise<boolean> =>
	recordPaymentEvent(
		context.db,
		{
			orderNumber: status.order_id,
			transactionId: status.transaction_id,
			transactionStatus: status.transaction_status,
			fraudStatus: status.fraud_status ?? null,
			statusCode: status.status_code,
			grossAmount: status.gross_amount,
			paymentType: status.payment_type ?? null,
			origin: source.origin,
			signatureValid: source.signatureValid,
			raw: status,
		},
		context.now,
	);

const releaseEvent = async (
	context: TPaymentContext,
	status: TMidtransStatus,
): Promise<void> => {
	await context.db
		.prepare(RELEASE_EVENT_SQL)
		.bind(status.transaction_id, status.transaction_status)
		.run();
};

export const processMidtransStatus = async (
	context: TPaymentContext,
	status: TMidtransStatus,
	source: TPaymentSource,
): Promise<TPaymentResult> => {
	const fields = {
		orderNumber: status.order_id,
		transactionStatus: status.transaction_status,
		origin: source.origin,
	};
	const order = await getOrderByNumber(context.db, status.order_id);
	if (!order) {
		logger.warn(MARKETPLACE_LOG_EVENT.PAYMENT_ORDER_UNKNOWN, fields);
		return { outcome: PAYMENT_OUTCOME.UNKNOWN_ORDER, order: null };
	}
	const recorded = await recordEvent(context, status, source);
	if (!recorded) {
		logger.info(MARKETPLACE_LOG_EVENT.PAYMENT_EVENT_DUPLICATE, fields);
		return { outcome: PAYMENT_OUTCOME.DUPLICATE, order };
	}
	logger.info(MARKETPLACE_LOG_EVENT.PAYMENT_EVENT_RECORDED, fields);
	if (!amountMatches(status, order)) {
		logger.error(MARKETPLACE_LOG_EVENT.PAYMENT_AMOUNT_MISMATCH, {
			...fields,
			grossAmount: status.gross_amount,
			currency: status.currency,
			totalIdr: order.totalIdr,
		});
		return { outcome: PAYMENT_OUTCOME.AMOUNT_MISMATCH, order };
	}
	const transition = nextOrderStatus(order.status, {
		transactionStatus: status.transaction_status,
		fraudStatus: status.fraud_status ?? null,
	});
	return applyOrderTransition(
		context,
		order,
		transition,
		paymentDetails(status),
	).catch(async (cause: unknown): Promise<never> => {
		await releaseEvent(context, status);
		throw cause;
	});
};
