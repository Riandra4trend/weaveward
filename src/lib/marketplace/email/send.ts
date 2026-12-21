import "server-only";
import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { logger } from "@/lib/logger";
import { EMAIL_STATUS, MARKETPLACE_LOG_EVENT } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceEnvironment } from "../environment";
import { logEmail } from "../repository/email-log";
import { resendMailer } from "./resend";
import {
	EMAIL_FAILURE_REASON,
	type TEmailOutcome,
	type TMarketplaceEmail,
	type TMarketplaceMailer,
} from "./types";

export const marketplaceMailer = (): TMarketplaceMailer => {
	try {
		const env = marketplaceEnvironment().env;
		return resendMailer(
			env.RESEND_API_KEY && env.MARKETPLACE_EMAIL_FROM
				? { apiKey: env.RESEND_API_KEY, from: env.MARKETPLACE_EMAIL_FROM }
				: null,
		);
	} catch {
		return resendMailer(null);
	}
};

const safeSend = async (
	mailer: TMarketplaceMailer,
	email: TMarketplaceEmail,
): Promise<TEmailOutcome> => {
	try {
		return await mailer.send(email);
	} catch (error) {
		return {
			status: EMAIL_STATUS.FAILED,
			providerId: null,
			error: `${EMAIL_FAILURE_REASON.NETWORK}:${error instanceof Error ? error.name : EMAIL_FAILURE_REASON.UNKNOWN}`,
		};
	}
};

const reportOutcome = (
	email: TMarketplaceEmail,
	result: TEmailOutcome,
): void => {
	const fields = {
		template: email.template,
		orderId: email.orderId ?? null,
		deliveryId: email.deliveryId ?? null,
		attachments: email.attachments ? A.length(email.attachments) : 0,
		reason: result.error,
	};
	match(result.status)
		.with(EMAIL_STATUS.SENT, (): void =>
			logger.info(MARKETPLACE_LOG_EVENT.EMAIL_SENT, fields),
		)
		.with(EMAIL_STATUS.SKIPPED, (): void =>
			logger.warn(MARKETPLACE_LOG_EVENT.EMAIL_SKIPPED, fields),
		)
		.with(EMAIL_STATUS.FAILED, (): void =>
			logger.error(MARKETPLACE_LOG_EVENT.EMAIL_FAILED, fields),
		)
		.exhaustive();
};

export const sendMarketplaceEmail = async (
	db: TMarketplaceDatabase,
	email: TMarketplaceEmail,
	now: number,
	mailer: TMarketplaceMailer = marketplaceMailer(),
): Promise<TEmailOutcome> => {
	const result = await safeSend(mailer, email);
	const attached = result.status === EMAIL_STATUS.SENT && email.attachments;
	reportOutcome(email, result);
	try {
		await logEmail(
			db,
			{
				recipient: email.to,
				template: email.template,
				subject: email.subject,
				status: result.status,
				providerId: result.providerId,
				error: result.error,
				orderId: email.orderId ?? null,
				customerId: email.customerId ?? null,
				deliveryId: email.deliveryId ?? null,
				attachmentCount: attached ? A.length(attached) : 0,
				attachmentBytes: attached ? (email.attachmentBytes ?? 0) : 0,
			},
			now,
		);
	} catch (error) {
		logger.error(MARKETPLACE_LOG_EVENT.EMAIL_FAILED, {
			template: email.template,
			reason: EMAIL_FAILURE_REASON.LOG_FAILED,
			error,
		});
	}
	return result;
};
