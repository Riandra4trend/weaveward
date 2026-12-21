import { z } from "zod";
import { cartSchema } from "@/components/marketplace/cart/cart-items";
import { PAYMENT_METHOD } from "../payments/constants";
import { customerEmailSchema } from "../schema/account";
import { discountCodeSchema } from "../schema/commerce";

export const CHECKOUT_LIMIT = {
	NAME_MAX: 120,
	CODE_MAX: 40,
	BODY_BYTES: 16_384,
} as const;

export const CHECKOUT_FIELD = {
	EMAIL: "email",
	NAME: "name",
	ITEMS: "items",
	DISCOUNT_CODE: "discountCode",
	PAYMENT_METHOD: "paymentMethod",
	LICENSE_ACCEPTED: "licenseAccepted",
} as const;

export type TCheckoutField =
	(typeof CHECKOUT_FIELD)[keyof typeof CHECKOUT_FIELD];

export const checkoutInputSchema = z.object({
	[CHECKOUT_FIELD.EMAIL]: customerEmailSchema.optional(),
	[CHECKOUT_FIELD.NAME]: z.string().trim().min(1).max(CHECKOUT_LIMIT.NAME_MAX),
	[CHECKOUT_FIELD.ITEMS]: cartSchema.min(1),
	[CHECKOUT_FIELD.DISCOUNT_CODE]: discountCodeSchema.nullable().default(null),
	[CHECKOUT_FIELD.PAYMENT_METHOD]: z.enum(PAYMENT_METHOD),
	[CHECKOUT_FIELD.LICENSE_ACCEPTED]: z.literal(true),
});

export type TCheckoutInput = z.infer<typeof checkoutInputSchema>;

export const quoteInputSchema = z.object({
	items: cartSchema,
	discountCode: z.string().trim().max(CHECKOUT_LIMIT.CODE_MAX).default(""),
});

export type TQuoteInput = z.infer<typeof quoteInputSchema>;

export const discountCheckSchema = z.object({
	[CHECKOUT_FIELD.ITEMS]: cartSchema.min(1),
	[CHECKOUT_FIELD.DISCOUNT_CODE]: discountCodeSchema,
});

export type TDiscountCheckInput = z.infer<typeof discountCheckSchema>;
