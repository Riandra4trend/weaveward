export const LEAD_LOG_EVENT = {
	RECEIVED: "lead.received",
	SAVED: "lead.saved",
	ORIGIN_REJECTED: "lead.origin_rejected",
	BODY_REJECTED: "lead.body_rejected",
	VALIDATION_FAILED: "lead.validation_failed",
	HONEYPOT_TRIGGERED: "lead.honeypot_triggered",
	TURNSTILE_FAILED: "lead.turnstile_failed",
	RATE_LIMITED: "lead.rate_limited",
	CONFIGURATION_INVALID: "lead.configuration_invalid",
	CLIENT_ADDRESS_MISSING: "lead.client_address_missing",
	STORAGE_FAILED: "lead.storage_failed",
	EMAIL_FAILED: "lead.email_failed",
} as const;

export type TLeadLogEvent =
	(typeof LEAD_LOG_EVENT)[keyof typeof LEAD_LOG_EVENT];
