import { SERVICE_SLUGS } from "@/content/types";

export const LEAD_FIELD = {
	NAME: "name",
	COMPANY: "company",
	EMAIL: "email",
	WHATSAPP: "whatsapp",
	SERVICE: "service",
	BUDGET: "budget",
	MESSAGE: "message",
	CONSENT: "consent",
	WEBSITE: "website",
	TURNSTILE_TOKEN: "turnstileToken",
	SOURCE: "source",
	UTM: "utm",
} as const;

export type TLeadField = (typeof LEAD_FIELD)[keyof typeof LEAD_FIELD];

export const LEAD_SERVICE_OTHER = "other";

export const LEAD_SERVICES = [...SERVICE_SLUGS, LEAD_SERVICE_OTHER] as const;

export type TLeadService = (typeof LEAD_SERVICES)[number];

export const LEAD_BUDGET = {
	NONE: "",
	UNDER_25M: "under-25m",
	FROM_25M_TO_75M: "25m-75m",
	FROM_75M_TO_150M: "75m-150m",
	FROM_150M: "150m-plus",
	NOT_SURE: "not-sure",
} as const;

export const LEAD_BUDGETS = [
	LEAD_BUDGET.NONE,
	LEAD_BUDGET.UNDER_25M,
	LEAD_BUDGET.FROM_25M_TO_75M,
	LEAD_BUDGET.FROM_75M_TO_150M,
	LEAD_BUDGET.FROM_150M,
	LEAD_BUDGET.NOT_SURE,
] as const;

export type TLeadBudget = (typeof LEAD_BUDGETS)[number];

export const UTM_KEYS = [
	"utm_source",
	"utm_medium",
	"utm_campaign",
	"utm_content",
	"utm_term",
] as const;

export type TUtmKey = (typeof UTM_KEYS)[number];

export type TLeadUtm = Record<string, string>;

export const LEAD_LIMIT = {
	NAME_MIN: 2,
	NAME_MAX: 100,
	COMPANY_MAX: 160,
	EMAIL_MAX: 254,
	WHATSAPP_MIN: 9,
	WHATSAPP_MAX: 25,
	PHONE_DIGITS_MIN: 9,
	PHONE_DIGITS_MAX: 15,
	MESSAGE_MIN: 20,
	MESSAGE_MAX: 5000,
	WEBSITE_MAX: 200,
	TURNSTILE_TOKEN_MAX: 2048,
	SOURCE_MAX: 500,
	UTM_VALUE_MAX: 200,
	BODY_BYTES_MAX: 16_384,
} as const;

export const LEAD_RATE_LIMIT = {
	MAX_PER_WINDOW: 5,
	WINDOW_MS: 3_600_000,
	RETRY_AFTER_SECONDS: 3600,
} as const;

export const LEAD_TURNSTILE_ACTION = "contact";

export const LEAD_HTTP_METHOD = { POST: "POST" } as const;

export type TLeadPayload = {
	name: string;
	company: string;
	email: string;
	whatsapp: string;
	service: string;
	budget: string;
	message: string;
	consent: boolean;
	website: string;
	turnstileToken: string;
	source: string;
	utm: TLeadUtm;
};

export type TLeadReceipt = {
	saved: true;
	reference: string;
	emailsSent: boolean;
};
