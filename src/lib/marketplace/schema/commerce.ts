import { S } from "@mobily/ts-belt";
import { z } from "zod";
import {
	BASIS_POINTS,
	DISCOUNT_KIND,
	LICENSE_TIER,
	PRODUCT_LIMIT,
	type TDiscountKind,
	type TLicenseTier,
} from "../constants";
import { slugSchema } from "./product";

const CODE_PATTERN = /^[A-Za-z0-9_-]+$/;
const CODE_MAX = 40;
const TERMS_MAX = 8000;

export const licenseUpdateSchema = z.object({
	tier: z.enum(LICENSE_TIER),
	name: z.string().trim().min(1).max(PRODUCT_LIMIT.NAME_MAX),
	multiplierBp: z.number().int().positive(),
	summary: z
		.string()
		.trim()
		.max(PRODUCT_LIMIT.TAGLINE_MAX * 2),
	terms: z.string().trim().max(TERMS_MAX),
	active: z.boolean(),
	sortOrder: z.number().int(),
});

export type TLicenseUpdate = z.infer<typeof licenseUpdateSchema>;

export type TMarketplaceLicense = {
	tier: TLicenseTier;
	name: string;
	multiplierBp: number;
	summary: string;
	terms: string;
	active: boolean;
	sortOrder: number;
	updatedAt: number;
};

export const categoryInputSchema = z.object({
	slug: slugSchema,
	name: z.string().trim().min(1).max(PRODUCT_LIMIT.NAME_MAX),
	description: z
		.string()
		.trim()
		.max(PRODUCT_LIMIT.TAGLINE_MAX * 2)
		.default(""),
	sortOrder: z.number().int().default(0),
});

export type TCategoryInput = z.infer<typeof categoryInputSchema>;

export type TCategoryInputValues = z.input<typeof categoryInputSchema>;

export const categoryUpdateSchema = z.object({
	name: z.string().trim().min(1).max(PRODUCT_LIMIT.NAME_MAX).optional(),
	description: z
		.string()
		.trim()
		.max(PRODUCT_LIMIT.TAGLINE_MAX * 2)
		.optional(),
	sortOrder: z.number().int().optional(),
});

export type TCategoryUpdate = z.input<typeof categoryUpdateSchema>;

export type TMarketplaceCategory = {
	slug: string;
	name: string;
	description: string;
	sortOrder: number;
	createdAt: number;
	updatedAt: number;
};

export type TMarketplaceCategoryCount = TMarketplaceCategory & {
	productCount: number;
};

export const discountCodeSchema = z
	.string()
	.trim()
	.min(1)
	.max(CODE_MAX)
	.regex(CODE_PATTERN)
	.transform((code: string): string => S.toUpperCase(code));

export const discountInputSchema = z
	.object({
		code: discountCodeSchema,
		description: z.string().trim().max(PRODUCT_LIMIT.TAGLINE_MAX).default(""),
		kind: z.enum(DISCOUNT_KIND),
		value: z.number().int().positive(),
		minSubtotalIdr: z.number().int().nonnegative().default(0),
		maxRedemptions: z.number().int().positive().nullable().default(null),
		startsAt: z.number().int().nonnegative().nullable().default(null),
		endsAt: z.number().int().nonnegative().nullable().default(null),
		active: z.boolean().default(true),
	})
	.refine(
		(input): boolean =>
			input.kind !== DISCOUNT_KIND.PERCENT || input.value <= BASIS_POINTS,
	);
export type TDiscountInput = z.infer<typeof discountInputSchema>;

export type TDiscountInputValues = z.input<typeof discountInputSchema>;

export type TMarketplaceDiscount = {
	id: string;
	code: string;
	description: string;
	kind: TDiscountKind;
	value: number;
	minSubtotalIdr: number;
	maxRedemptions: number | null;
	redemptions: number;
	startsAt: number | null;
	endsAt: number | null;
	active: boolean;
	createdAt: number;
	updatedAt: number;
};
