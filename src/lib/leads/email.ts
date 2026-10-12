import "server-only";
import { A, G, O } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import { logger } from "@/lib/logger";
import { CONTENT_TYPE, HTTP_HEADER } from "@/shared/http";
import { LEAD_HTTP_METHOD } from "./contract";
import {
	leadEmails,
	type TEmailRecipient,
	type TLeadEmail,
} from "./email-content";
import type { TLeadEnvironment } from "./environment";
import { ELeadEmailRejected } from "./errors";
import { LEAD_LOG_EVENT } from "./log-event";
import type { TStoredLead } from "./schema";

export type TLeadEmailReport = {
	attempted: number;
	delivered: number;
};

type TEmailSettings = {
	apiKey: string;
	from: string;
	teamAddress: string;
};

type TEmailDelivery = {
	recipient: TEmailRecipient;
	delivered: boolean;
	providerStatus?: number;
	error?: unknown;
};

const RESEND_EMAILS_URL = "https://api.resend.com/emails";
const AUTHORIZATION_HEADER = "Authorization";
const IDEMPOTENCY_HEADER = "Idempotency-Key";
const BEARER_PREFIX = "Bearer ";
const IDEMPOTENCY_SEPARATOR = "-";
const TIMEOUT_MS = 10_000;
const UNKNOWN_PROVIDER_ERROR = "unknown";
const PROVIDER_ERROR_NAME = /^[a-z_]{1,64}$/i;

const emailSettings = (env: TLeadEnvironment): TEmailSettings | null =>
	env.RESEND_API_KEY && env.LEAD_EMAIL_FROM && env.LEAD_NOTIFICATION_EMAIL
		? {
				apiKey: env.RESEND_API_KEY,
				from: env.LEAD_EMAIL_FROM,
				teamAddress: env.LEAD_NOTIFICATION_EMAIL,
			}
		: null;

const providerErrorName = async (response: Response): Promise<string> =>
	match(await O.fromPromise(response.json()))
		.with(
			{ name: P.string.regex(PROVIDER_ERROR_NAME) },
			(body): string => body.name,
		)
		.otherwise((): string => UNKNOWN_PROVIDER_ERROR);

const deliver = async (
	email: TLeadEmail,
	settings: TEmailSettings,
	idempotencyKey: string,
): Promise<TEmailDelivery> => {
	try {
		const response = await fetch(RESEND_EMAILS_URL, {
			method: LEAD_HTTP_METHOD.POST,
			headers: {
				[AUTHORIZATION_HEADER]: `${BEARER_PREFIX}${settings.apiKey}`,
				[HTTP_HEADER.CONTENT_TYPE]: CONTENT_TYPE.JSON,
				[IDEMPOTENCY_HEADER]: idempotencyKey,
			},
			body: JSON.stringify({ from: settings.from, ...email.message }),
			signal: AbortSignal.timeout(TIMEOUT_MS),
		});
		if (response.ok) {
			return { recipient: email.recipient, delivered: true };
		}
		const providerError = await providerErrorName(response);
		return {
			recipient: email.recipient,
			delivered: false,
			providerStatus: response.status,
			error: new ELeadEmailRejected(response.status, providerError),
		};
	} catch (error) {
		return { recipient: email.recipient, delivered: false, error };
	}
};

const logFailure = (
	delivery: TEmailDelivery,
	reference: string,
	requestId: string,
): void => {
	logger.error(LEAD_LOG_EVENT.EMAIL_FAILED, {
		requestId,
		reference,
		recipient: delivery.recipient,
		providerStatus: delivery.providerStatus,
		error: delivery.error,
	});
};

export const sendLeadEmails = async (
	lead: TStoredLead,
	env: TLeadEnvironment,
	requestId: string,
): Promise<TLeadEmailReport> => {
	const settings = emailSettings(env);
	if (G.isNullable(settings)) {
		return { attempted: 0, delivered: 0 };
	}
	const emails = leadEmails(lead, settings.teamAddress);
	const deliveries = await Promise.all(
		A.mapWithIndex(
			emails,
			(index: number, email: TLeadEmail): Promise<TEmailDelivery> =>
				deliver(email, settings, `${lead.id}${IDEMPOTENCY_SEPARATOR}${index}`),
		),
	);
	const failures = A.filter(
		deliveries,
		(delivery: TEmailDelivery): boolean => !delivery.delivered,
	);
	A.forEach(failures, (failure: TEmailDelivery): void =>
		logFailure(failure, lead.id, requestId),
	);
	return {
		attempted: A.length(emails),
		delivered: A.length(deliveries) - A.length(failures),
	};
};

export const allEmailsSent = (report: TLeadEmailReport): boolean =>
	report.attempted > 0 && report.delivered === report.attempted;
