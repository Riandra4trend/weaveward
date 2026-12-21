import { A, D, S } from "@mobily/ts-belt";
import { z } from "zod";
import type { TErrorFields } from "@/lib/http";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { PRODUCT_LIMIT } from "../constants";
import { marketplaceInvalid } from "../errors";

const COPY = MARKETPLACE_MESSAGE.AUTH;

export const PASSWORD_POLICY = {
	MIN: 10,
	MAX: 128,
	LETTER: /\p{L}/u,
	NUMBER: /\p{N}/u,
} as const;

const TOKEN_MAX = 256;
const REASON_MAX = 1000;
const LOGIN_PASSWORD_MAX = 1024;

export const passwordSchema = z
	.string()
	.min(PASSWORD_POLICY.MIN, COPY.PASSWORD_TOO_SHORT)
	.max(PASSWORD_POLICY.MAX, COPY.PASSWORD_TOO_LONG)
	.regex(PASSWORD_POLICY.LETTER, COPY.PASSWORD_NEEDS_LETTER)
	.regex(PASSWORD_POLICY.NUMBER, COPY.PASSWORD_NEEDS_NUMBER);

const EMAIL_MAX = 254;

export const authEmailSchema = z
	.string()
	.trim()
	.toLowerCase()
	.pipe(z.email(COPY.EMAIL_INVALID).max(EMAIL_MAX, COPY.EMAIL_INVALID));

export const registerInputSchema = z
	.object({
		name: z
			.string()
			.trim()
			.min(1, COPY.NAME_REQUIRED)
			.max(PRODUCT_LIMIT.NAME_MAX),
		email: authEmailSchema,
		password: passwordSchema,
		consent: z.literal(true, COPY.CONSENT_REQUIRED),
	})
	.refine((input): boolean => S.toLowerCase(input.password) !== input.email, {
		message: COPY.PASSWORD_MATCHES_EMAIL,
		path: ["password"],
	});

export type TRegisterInput = z.infer<typeof registerInputSchema>;

export const loginInputSchema = z.object({
	email: authEmailSchema,
	password: z.string().min(1).max(LOGIN_PASSWORD_MAX),
});

export type TLoginInput = z.infer<typeof loginInputSchema>;

export const tokenInputSchema = z.object({
	token: z.string().trim().min(1).max(TOKEN_MAX),
});

export type TTokenInput = z.infer<typeof tokenInputSchema>;

export const forgotInputSchema = z.object({ email: authEmailSchema });

export type TForgotInput = z.infer<typeof forgotInputSchema>;

export const resetInputSchema = z.object({
	token: z.string().trim().min(1).max(TOKEN_MAX),
	password: passwordSchema,
});

export type TResetInput = z.infer<typeof resetInputSchema>;

export const changePasswordInputSchema = z
	.object({
		currentPassword: z.string().min(1).max(LOGIN_PASSWORD_MAX),
		newPassword: passwordSchema,
	})
	.refine((input): boolean => input.currentPassword !== input.newPassword, {
		message: COPY.PASSWORD_SAME,
		path: ["newPassword"],
	});

export type TChangePasswordInput = z.infer<typeof changePasswordInputSchema>;

export const profileInputSchema = z.object({
	name: z
		.string()
		.trim()
		.min(1, COPY.NAME_REQUIRED)
		.max(PRODUCT_LIMIT.NAME_MAX),
});

export type TProfileInput = z.infer<typeof profileInputSchema>;

export const preferencesInputSchema = z.object({
	productUpdates: z.boolean(),
});

export type TPreferencesInput = z.infer<typeof preferencesInputSchema>;

export const deletionInputSchema = z.object({
	password: z.string().min(1).max(LOGIN_PASSWORD_MAX),
	reason: z.string().trim().max(REASON_MAX).default(""),
});

export type TDeletionInput = z.infer<typeof deletionInputSchema>;

const issueFields = (issues: z.ZodError["issues"]): TErrorFields =>
	D.fromPairs(
		A.map(issues, (issue): readonly [string, string] => [
			String(issue.path[0] ?? ""),
			issue.message,
		]),
	);

export const parseAuthInput = <T>(schema: z.ZodType<T>, input: unknown): T => {
	const parsed = schema.safeParse(input);
	if (!parsed.success) {
		throw marketplaceInvalid(
			MARKETPLACE_MESSAGE.ERROR.INVALID_INPUT,
			issueFields(parsed.error.issues),
		);
	}
	return parsed.data;
};

const ENTITLEMENT_ID_MAX = 64;

export const downloadRequestSchema = z.object({
	entitlementId: z.string().trim().min(1).max(ENTITLEMENT_ID_MAX),
});

export type TDownloadRequest = z.infer<typeof downloadRequestSchema>;
