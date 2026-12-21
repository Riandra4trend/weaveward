import { A } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import { CONTENT_TYPE, HTTP_HEADER } from "@/shared/http";
import { EMAIL_STATUS } from "../constants";
import {
	EMAIL_FAILURE_REASON,
	EMAIL_SKIP_REASON,
	type TEmailAttachment,
	type TEmailOutcome,
	type TMarketplaceEmail,
	type TMarketplaceMailer,
} from "./types";

export type TResendSettings = {
	apiKey: string;
	from: string;
};

const RESEND_EMAILS_URL = "https://api.resend.com/emails";
const POST = "POST";
const AUTHORIZATION_HEADER = "Authorization";
const IDEMPOTENCY_HEADER = "Idempotency-Key";
const BEARER_PREFIX = "Bearer ";
const REASON_SEPARATOR = ":";
const TIMEOUT_MS = 20_000;
const UNKNOWN = "unknown";
const PROVIDER_ERROR_NAME = /^[a-z_]{1,64}$/i;
const PROVIDER_ID = /^[\w-]{1,128}$/;

const outcome = (
	status: TEmailOutcome["status"],
	providerId: string | null,
	error: string | null,
): TEmailOutcome => ({ status, providerId, error });

const rejection = (status: number, body: unknown): string =>
	A.join(
		[
			EMAIL_FAILURE_REASON.PROVIDER_REJECTED,
			String(status),
			match(body)
				.with(
					{ name: P.string.regex(PROVIDER_ERROR_NAME) },
					(value): string => value.name,
				)
				.otherwise((): string => UNKNOWN),
		],
		REASON_SEPARATOR,
	);

const requestBody = (
	email: TMarketplaceEmail,
	settings: TResendSettings,
): string =>
	JSON.stringify({
		from: settings.from,
		to: [email.to],
		subject: email.subject,
		html: email.html,
		text: email.text,
		...(email.attachments && A.isNotEmpty(email.attachments)
			? {
					attachments: A.map(
						email.attachments,
						(attachment: TEmailAttachment): TEmailAttachment => ({
							filename: attachment.filename,
							content: attachment.content,
						}),
					),
				}
			: {}),
	});

const deliver = async (
	email: TMarketplaceEmail,
	settings: TResendSettings,
): Promise<TEmailOutcome> => {
	try {
		const response = await fetch(RESEND_EMAILS_URL, {
			method: POST,
			headers: {
				[AUTHORIZATION_HEADER]: `${BEARER_PREFIX}${settings.apiKey}`,
				[HTTP_HEADER.CONTENT_TYPE]: CONTENT_TYPE.JSON,
				[IDEMPOTENCY_HEADER]: email.idempotencyKey,
			},
			body: requestBody(email, settings),
			signal: AbortSignal.timeout(TIMEOUT_MS),
		});
		const body: unknown = await response.json().catch((): null => null);
		const providerId = match(body)
			.with({ id: P.string.regex(PROVIDER_ID) }, (value): string => value.id)
			.otherwise((): null => null);
		return response.ok
			? outcome(EMAIL_STATUS.SENT, providerId, null)
			: outcome(EMAIL_STATUS.FAILED, null, rejection(response.status, body));
	} catch (error) {
		return outcome(
			EMAIL_STATUS.FAILED,
			null,
			`${EMAIL_FAILURE_REASON.NETWORK}${REASON_SEPARATOR}${error instanceof Error ? error.name : UNKNOWN}`,
		);
	}
};

export const resendMailer = (
	settings: TResendSettings | null,
): TMarketplaceMailer => ({
	send: (email: TMarketplaceEmail): Promise<TEmailOutcome> =>
		settings
			? deliver(email, settings)
			: Promise.resolve(
					outcome(EMAIL_STATUS.SKIPPED, null, EMAIL_SKIP_REASON.NOT_CONFIGURED),
				),
});
