import { A } from "@mobily/ts-belt";
import { z } from "zod";
import { ERROR_CODE } from "@/lib/http";
import { logger } from "@/lib/logger";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { HTTP_STATUS } from "@/shared/http";
import {
	MARKETPLACE_LOG_EVENT,
	PAYMENT_EVENT_ORIGIN,
	type TPaymentEventOrigin,
} from "../constants";
import { EMarketplacePaymentError, marketplaceInvalid } from "../errors";
import {
	type TMidtransSignatureInput,
	verifyMidtransSignature,
} from "../midtrans-signature";
import {
	requireMidtransServerKey,
	requireMidtransSignatureSecrets,
} from "./config";
import { PAYMENT_OUTCOME } from "./constants";
import { fetchMidtransStatus, type TMidtransStatus } from "./midtrans-api";
import { processMidtransStatus } from "./process-status";
import type { TPaymentContext, TPaymentResult } from "./types";

export const midtransNotificationSchema = z.object({
	order_id: z.string().min(1),
	status_code: z.string().min(1),
	gross_amount: z.string().min(1),
	signature_key: z.string().min(1),
	transaction_status: z.string().optional(),
});

const signatureRejected = (): EMarketplacePaymentError =>
	new EMarketplacePaymentError({
		code: ERROR_CODE.UNAUTHORIZED,
		status: HTTP_STATUS.UNAUTHORIZED,
		message: MARKETPLACE_MESSAGE.PAYMENT.SIGNATURE_INVALID,
	});

const signatureMatches = async (
	input: TMidtransSignatureInput,
	secrets: readonly string[],
): Promise<boolean> =>
	A.some(
		await Promise.all(
			A.map(
				secrets,
				(secret: string): Promise<boolean> =>
					verifyMidtransSignature(input, secret),
			),
		),
		(matched: boolean): boolean => matched,
	);

const statusSignatureValid = (
	status: TMidtransStatus,
	secrets: readonly string[],
): Promise<boolean> =>
	status.signature_key
		? signatureMatches(
				{
					orderId: status.order_id,
					statusCode: status.status_code,
					grossAmount: status.gross_amount,
					signatureKey: status.signature_key,
				},
				secrets,
			)
		: Promise.resolve(false);

const confirmAndProcess = async (
	context: TPaymentContext,
	orderNumber: string,
	origin: TPaymentEventOrigin,
	notificationVerified: boolean,
): Promise<TPaymentResult> => {
	const status = await fetchMidtransStatus(
		context.config,
		orderNumber,
		context.fetcher,
	);
	if (!status) {
		logger.info(MARKETPLACE_LOG_EVENT.PAYMENT_EVENT_IGNORED, {
			orderNumber,
			origin,
		});
		return { outcome: PAYMENT_OUTCOME.NOT_FOUND, order: null };
	}
	const signatureValid =
		notificationVerified ||
		(await statusSignatureValid(status, context.config.signatureSecretKeys));
	return processMidtransStatus(context, status, { origin, signatureValid });
};

export const handleMidtransNotification = async (
	context: TPaymentContext,
	body: unknown,
): Promise<TPaymentResult> => {
	const secrets = requireMidtransSignatureSecrets(context.config);
	const parsed = midtransNotificationSchema.safeParse(body);
	if (!parsed.success) {
		throw marketplaceInvalid(MARKETPLACE_MESSAGE.ERROR.INVALID_INPUT);
	}
	const notification = parsed.data;
	logger.info(MARKETPLACE_LOG_EVENT.PAYMENT_NOTIFICATION_RECEIVED, {
		orderNumber: notification.order_id,
		statusCode: notification.status_code,
		transactionStatus: notification.transaction_status,
	});
	const valid = await signatureMatches(
		{
			orderId: notification.order_id,
			statusCode: notification.status_code,
			grossAmount: notification.gross_amount,
			signatureKey: notification.signature_key,
		},
		secrets,
	);
	if (!valid) {
		logger.warn(MARKETPLACE_LOG_EVENT.PAYMENT_SIGNATURE_INVALID, {
			orderNumber: notification.order_id,
		});
		throw signatureRejected();
	}
	return confirmAndProcess(
		context,
		notification.order_id,
		PAYMENT_EVENT_ORIGIN.NOTIFICATION,
		true,
	);
};

export const syncOrderPayment = (
	context: TPaymentContext,
	orderNumber: string,
): Promise<TPaymentResult> => {
	requireMidtransServerKey(context.config);
	return confirmAndProcess(
		context,
		orderNumber,
		PAYMENT_EVENT_ORIGIN.STATUS_SYNC,
		false,
	);
};
