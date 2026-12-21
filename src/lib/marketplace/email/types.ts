import type { TEmailStatus, TEmailTemplate } from "../constants";

export type TEmailAttachment = {
	filename: string;
	content: string;
};

export type TEmailContent = {
	subject: string;
	html: string;
	text: string;
};

export type TMarketplaceEmail = TEmailContent & {
	to: string;
	template: TEmailTemplate;
	idempotencyKey: string;
	orderId?: string | null;
	customerId?: string | null;
	deliveryId?: string | null;
	attachments?: readonly TEmailAttachment[];
	attachmentBytes?: number;
};

export type TEmailOutcome = {
	status: TEmailStatus;
	providerId: string | null;
	error: string | null;
};

export type TMarketplaceMailer = {
	send: (email: TMarketplaceEmail) => Promise<TEmailOutcome>;
};

export const EMAIL_SKIP_REASON = {
	NOT_CONFIGURED: "email_not_configured",
} as const;

export const EMAIL_FAILURE_REASON = {
	PROVIDER_REJECTED: "provider_rejected",
	NETWORK: "network_error",
	LOG_FAILED: "log_failed",
	UNKNOWN: "unknown",
} as const;
