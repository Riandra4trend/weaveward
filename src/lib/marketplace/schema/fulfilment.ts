import { z } from "zod";
import {
	DELIVERY_CHANNEL,
	DELIVERY_KIND,
	DELIVERY_STATUS,
	EMAIL_STATUS,
	EMAIL_TEMPLATE,
	ENTITLEMENT_KIND,
	type TDeliveryChannel,
	type TDeliveryKind,
	type TDeliveryStatus,
	type TEmailStatus,
	type TEmailTemplate,
	type TEntitlementKind,
	type TEntitlementStatus,
} from "../constants";
import { customerEmailSchema } from "./account";

const idSchema = z.string().min(1);
const TEXT_MAX = 2000;
const VERSION_MAX = 40;
const NOTES_MAX = 8000;

export const entitlementInputSchema = z.object({
	customerId: idSchema.nullable(),
	email: customerEmailSchema,
	orderItemId: idSchema,
	productId: idSchema,
	kind: z.enum(ENTITLEMENT_KIND),
});

export type TEntitlementInput = z.infer<typeof entitlementInputSchema>;

export type TMarketplaceEntitlement = {
	id: string;
	customerId: string | null;
	email: string;
	orderItemId: string;
	productId: string;
	kind: TEntitlementKind;
	status: TEntitlementStatus;
	grantedAt: number | null;
	revokedAt: number | null;
	revokeReason: string | null;
	createdAt: number;
	updatedAt: number;
};

export const deliveryInputSchema = z
	.object({
		entitlementId: idSchema.nullable(),
		orderId: idSchema.nullable(),
		channel: z.enum(DELIVERY_CHANNEL),
		kind: z.enum(DELIVERY_KIND),
		status: z.enum(DELIVERY_STATUS).default(DELIVERY_STATUS.PENDING),
	})
	.refine(
		(input): boolean => input.entitlementId !== null || input.orderId !== null,
	);

export type TDeliveryInput = z.infer<typeof deliveryInputSchema>;

export type TDeliveryInputValues = z.input<typeof deliveryInputSchema>;

export const deliveryAttemptSchema = z.object({
	status: z.enum(DELIVERY_STATUS),
	error: z.string().max(TEXT_MAX).nullable(),
});

export type TDeliveryAttempt = z.infer<typeof deliveryAttemptSchema>;

export const deliveryListQuerySchema = z.object({
	status: z.enum(DELIVERY_STATUS).optional(),
	page: z.coerce.number().int().min(1).default(1),
	pageSize: z.coerce.number().int().min(1).max(100).default(25),
});

export type TDeliveryListQuery = z.infer<typeof deliveryListQuerySchema>;

export type TDeliveryListQueryInput = z.input<typeof deliveryListQuerySchema>;

export type TMarketplaceDelivery = {
	id: string;
	entitlementId: string | null;
	orderId: string | null;
	channel: TDeliveryChannel;
	kind: TDeliveryKind;
	status: TDeliveryStatus;
	attempts: number;
	lastError: string | null;
	lastAttemptAt: number | null;
	completedAt: number | null;
	createdAt: number;
	updatedAt: number;
};

export type TDeliveryPage = {
	items: TMarketplaceDelivery[];
	total: number;
	page: number;
	pageSize: number;
};

export const emailLogInputSchema = z.object({
	recipient: z.string().min(1),
	template: z.enum(EMAIL_TEMPLATE),
	subject: z.string().max(TEXT_MAX),
	status: z.enum(EMAIL_STATUS),
	providerId: z.string().nullable().default(null),
	error: z.string().max(TEXT_MAX).nullable().default(null),
	orderId: idSchema.nullable().default(null),
	customerId: idSchema.nullable().default(null),
	deliveryId: idSchema.nullable().default(null),
	attachmentCount: z.number().int().nonnegative().default(0),
	attachmentBytes: z.number().int().nonnegative().default(0),
});

export type TEmailLogInput = z.input<typeof emailLogInputSchema>;

export type TMarketplaceEmailLog = {
	id: string;
	recipient: string;
	template: TEmailTemplate;
	subject: string;
	status: TEmailStatus;
	providerId: string | null;
	error: string | null;
	orderId: string | null;
	customerId: string | null;
	deliveryId: string | null;
	attachmentCount: number;
	attachmentBytes: number;
	createdAt: number;
};

export const emailLogListQuerySchema = z.object({
	orderId: idSchema.optional(),
	deliveryId: idSchema.optional(),
	page: z.coerce.number().int().min(1).default(1),
	pageSize: z.coerce.number().int().min(1).max(100).default(25),
});

export type TEmailLogListQuery = z.infer<typeof emailLogListQuerySchema>;

export type TEmailLogListQueryInput = z.input<typeof emailLogListQuerySchema>;

export type TEmailLogPage = {
	items: TMarketplaceEmailLog[];
	total: number;
	page: number;
	pageSize: number;
};

export const releaseInputSchema = z.object({
	productId: idSchema,
	version: z.string().trim().min(1).max(VERSION_MAX),
	notes: z.string().trim().max(NOTES_MAX).default(""),
	releasedAt: z.number().int().positive(),
});

export type TReleaseInput = z.infer<typeof releaseInputSchema>;

export type TReleaseInputValues = z.input<typeof releaseInputSchema>;

export type TMarketplaceRelease = {
	id: string;
	productId: string;
	version: string;
	notes: string;
	releasedAt: number;
	createdAt: number;
};
