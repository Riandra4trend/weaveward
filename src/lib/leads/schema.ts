import { S } from "@mobily/ts-belt";
import { z } from "zod";
import { LEAD_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import {
	LEAD_BUDGET,
	LEAD_BUDGETS,
	type LEAD_FIELD,
	LEAD_LIMIT,
	LEAD_SERVICES,
} from "./contract";

const PHONE_CHARACTERS = /^\+?[\d\s().-]+$/;
const NON_DIGITS = /\D/g;

const digitCount = (value: string): number =>
	S.length(S.replaceByRe(value, NON_DIGITS, ""));

const isPhoneNumber = (value: string): boolean =>
	PHONE_CHARACTERS.test(value) &&
	digitCount(value) >= LEAD_LIMIT.PHONE_DIGITS_MIN &&
	digitCount(value) <= LEAD_LIMIT.PHONE_DIGITS_MAX;

export const leadSchema = z.object({
	name: z
		.string()
		.trim()
		.min(LEAD_LIMIT.NAME_MIN, LEAD_MESSAGE.NAME_REQUIRED)
		.max(LEAD_LIMIT.NAME_MAX, LEAD_MESSAGE.NAME_TOO_LONG),
	company: z
		.string()
		.trim()
		.max(LEAD_LIMIT.COMPANY_MAX, LEAD_MESSAGE.COMPANY_TOO_LONG)
		.optional()
		.default(""),
	email: z
		.email(LEAD_MESSAGE.EMAIL_INVALID)
		.trim()
		.max(LEAD_LIMIT.EMAIL_MAX, LEAD_MESSAGE.EMAIL_TOO_LONG),
	whatsapp: z
		.string()
		.trim()
		.min(LEAD_LIMIT.WHATSAPP_MIN, LEAD_MESSAGE.WHATSAPP_INVALID)
		.max(LEAD_LIMIT.WHATSAPP_MAX, LEAD_MESSAGE.WHATSAPP_COUNTRY_CODE)
		.refine(isPhoneNumber, LEAD_MESSAGE.WHATSAPP_COUNTRY_CODE),
	service: z.enum(LEAD_SERVICES, { error: LEAD_MESSAGE.SERVICE_REQUIRED }),
	budget: z
		.enum(LEAD_BUDGETS, { error: LEAD_MESSAGE.BUDGET_INVALID })
		.optional()
		.default(LEAD_BUDGET.NONE),
	message: z
		.string()
		.trim()
		.min(LEAD_LIMIT.MESSAGE_MIN, LEAD_MESSAGE.MESSAGE_TOO_SHORT)
		.max(LEAD_LIMIT.MESSAGE_MAX, LEAD_MESSAGE.MESSAGE_TOO_LONG),
	consent: z.literal(true, { error: LEAD_MESSAGE.CONSENT_REQUIRED }),
	website: z.string().max(LEAD_LIMIT.WEBSITE_MAX).optional().default(""),
	turnstileToken: z
		.string()
		.max(LEAD_LIMIT.TURNSTILE_TOKEN_MAX, LEAD_MESSAGE.SECURITY_CHECK_FAILED)
		.optional()
		.default(""),
	source: z
		.string()
		.max(LEAD_LIMIT.SOURCE_MAX)
		.optional()
		.default(ROUTE.CONTACT),
	utm: z
		.record(z.string(), z.string().max(LEAD_LIMIT.UTM_VALUE_MAX))
		.optional()
		.default({}),
});

export type TLeadInput = z.infer<typeof leadSchema>;

export const LEAD_STATUS = { NEW: "New" } as const;

export type TLeadStatus = (typeof LEAD_STATUS)[keyof typeof LEAD_STATUS];

export type TStoredLead = Omit<
	TLeadInput,
	typeof LEAD_FIELD.WEBSITE | typeof LEAD_FIELD.TURNSTILE_TOKEN
> & {
	id: string;
	createdAt: number;
	status: TLeadStatus;
	ipHash: string;
};
