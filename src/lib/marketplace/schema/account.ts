import { S } from "@mobily/ts-belt";
import { z } from "zod";
import {
	CUSTOMER_STATUS,
	PRODUCT_LIMIT,
	TOKEN_PURPOSE,
	type TCustomerStatus,
	type TTokenPurpose,
} from "../constants";

const EMAIL_MAX = 254;
const PASSWORD_HASH_MAX = 512;

const CUSTOMER_PAGING = {
	FIRST_PAGE: 1,
	DEFAULT_PAGE_SIZE: 25,
	MAX_PAGE_SIZE: 100,
	SEARCH_MAX: EMAIL_MAX,
} as const;

export const customerEmailSchema = z
	.string()
	.trim()
	.max(EMAIL_MAX)
	.pipe(z.email())
	.transform((email: string): string => S.toLowerCase(email));

export const customerInputSchema = z.object({
	email: customerEmailSchema,
	name: z.string().trim().max(PRODUCT_LIMIT.NAME_MAX).default(""),
	passwordHash: z.string().min(1).max(PASSWORD_HASH_MAX),
});

export type TCustomerInput = z.infer<typeof customerInputSchema>;

export type TCustomerInputValues = z.input<typeof customerInputSchema>;

export const customerProfileSchema = z.object({
	name: z.string().trim().max(PRODUCT_LIMIT.NAME_MAX),
});

export type TCustomerProfile = z.infer<typeof customerProfileSchema>;

export type TMarketplaceCustomer = {
	id: string;
	email: string;
	name: string;
	passwordHash: string;
	status: TCustomerStatus;
	emailVerifiedAt: number | null;
	lastLoginAt: number | null;
	createdAt: number;
	updatedAt: number;
};

export type TMarketplaceCustomerSummary = Omit<
	TMarketplaceCustomer,
	"passwordHash"
>;

export const customerStatusSchema = z.enum(CUSTOMER_STATUS);

export const customerListQuerySchema = z.object({
	search: z.string().trim().max(CUSTOMER_PAGING.SEARCH_MAX).default(""),
	status: customerStatusSchema.optional(),
	page: z.coerce.number().int().min(1).default(CUSTOMER_PAGING.FIRST_PAGE),
	pageSize: z.coerce
		.number()
		.int()
		.min(1)
		.max(CUSTOMER_PAGING.MAX_PAGE_SIZE)
		.default(CUSTOMER_PAGING.DEFAULT_PAGE_SIZE),
});

export type TCustomerListQueryInput = z.input<typeof customerListQuerySchema>;

export type TCustomerListQuery = z.infer<typeof customerListQuerySchema>;

export type TCustomerPage = {
	items: TMarketplaceCustomerSummary[];
	total: number;
	page: number;
	pageSize: number;
};

export const sessionInputSchema = z.object({
	id: z.string().min(1),
	customerId: z.string().min(1),
	expiresAt: z.number().int().positive(),
});

export type TSessionInput = z.infer<typeof sessionInputSchema>;

export type TMarketplaceSession = {
	id: string;
	customerId: string;
	createdAt: number;
	lastSeenAt: number;
	expiresAt: number;
};

export type TMarketplaceSessionWithCustomer = TMarketplaceSession & {
	customer: TMarketplaceCustomerSummary;
};

export const authTokenInputSchema = z.object({
	customerId: z.string().min(1),
	purpose: z.enum(TOKEN_PURPOSE),
	tokenHash: z.string().min(1),
	expiresAt: z.number().int().positive(),
});

export type TAuthTokenInput = z.infer<typeof authTokenInputSchema>;

export type TMarketplaceAuthToken = {
	id: string;
	customerId: string;
	purpose: TTokenPurpose;
	tokenHash: string;
	expiresAt: number;
	usedAt: number | null;
	createdAt: number;
};
