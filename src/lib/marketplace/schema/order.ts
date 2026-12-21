import { z } from "zod";
import {
	LICENSE_TIER,
	ORDER_LIMIT,
	ORDER_STATUS,
	PAYMENT_EVENT_ORIGIN,
	PURCHASE_OPTION,
	type TLicenseTier,
	type TOrderStatus,
	type TPaymentEventOrigin,
	type TPurchaseOption,
} from "../constants";
import { customerEmailSchema } from "./account";

const idSchema = z.string().min(1);
const amountSchema = z.number().int().nonnegative();
const TEXT_MAX = 255;

export const orderItemInputSchema = z.object({
	productId: idSchema,
	productSlug: z.string().min(1),
	productName: z.string().min(1),
	option: z.enum(PURCHASE_OPTION),
	licenseTier: z.enum(LICENSE_TIER),
	licenseName: z.string().min(1),
	multiplierBp: z.number().int().positive(),
	basePriceIdr: amountSchema,
	unitPriceIdr: amountSchema,
	quantity: z.number().int().min(1).max(ORDER_LIMIT.MAX_QUANTITY),
	lineTotalIdr: amountSchema,
});

export type TOrderItemInput = z.infer<typeof orderItemInputSchema>;

export const orderInputSchema = z.object({
	orderNumber: z.string().min(1).max(TEXT_MAX),
	customerId: idSchema.nullable(),
	email: customerEmailSchema,
	subtotalIdr: amountSchema,
	discountIdr: amountSchema,
	totalIdr: amountSchema.max(ORDER_LIMIT.MAX_TOTAL_IDR),
	discountCode: z.string().nullable(),
	items: z.array(orderItemInputSchema).min(1).max(ORDER_LIMIT.MAX_ITEMS),
});

export type TOrderInput = z.infer<typeof orderInputSchema>;

export type TOrderInputValues = z.input<typeof orderInputSchema>;

export const orderPaymentUpdateSchema = z.object({
	status: z.enum(ORDER_STATUS),
	paymentType: z.string().max(TEXT_MAX).nullable(),
	transactionId: z.string().max(TEXT_MAX).nullable(),
	transactionStatus: z.string().max(TEXT_MAX).nullable(),
	fraudStatus: z.string().max(TEXT_MAX).nullable(),
	paidAt: z.number().int().nullable(),
});

export type TOrderPaymentUpdate = z.infer<typeof orderPaymentUpdateSchema>;

export const orderListQuerySchema = z.object({
	status: z.enum(ORDER_STATUS).optional(),
	search: z.string().trim().max(TEXT_MAX).default(""),
	page: z.coerce.number().int().min(1).default(1),
	pageSize: z.coerce.number().int().min(1).max(100).default(25),
});

export type TOrderListQuery = z.infer<typeof orderListQuerySchema>;

export type TOrderListQueryInput = z.input<typeof orderListQuerySchema>;

export type TMarketplaceOrder = {
	id: string;
	orderNumber: string;
	customerId: string | null;
	email: string;
	status: TOrderStatus;
	subtotalIdr: number;
	discountIdr: number;
	totalIdr: number;
	discountCode: string | null;
	paymentType: string | null;
	midtransTransactionId: string | null;
	midtransTransactionStatus: string | null;
	midtransFraudStatus: string | null;
	midtransSnapToken: string | null;
	midtransRedirectUrl: string | null;
	paidAt: number | null;
	createdAt: number;
	updatedAt: number;
};

export type TMarketplaceOrderItem = {
	id: string;
	orderId: string;
	productId: string;
	productSlug: string;
	productName: string;
	option: TPurchaseOption;
	licenseTier: TLicenseTier;
	licenseName: string;
	multiplierBp: number;
	basePriceIdr: number;
	unitPriceIdr: number;
	quantity: number;
	lineTotalIdr: number;
	createdAt: number;
};

export type TMarketplaceOrderWithItems = TMarketplaceOrder & {
	items: TMarketplaceOrderItem[];
};

export type TOrderListPage = {
	items: TMarketplaceOrder[];
	total: number;
	page: number;
	pageSize: number;
};

export const paymentEventInputSchema = z.object({
	orderNumber: z.string().min(1),
	transactionId: z.string().min(1),
	transactionStatus: z.string().min(1),
	fraudStatus: z.string().nullable(),
	statusCode: z.string().nullable(),
	grossAmount: z.string().nullable(),
	paymentType: z.string().nullable(),
	origin: z.enum(PAYMENT_EVENT_ORIGIN),
	signatureValid: z.boolean(),
	raw: z.unknown(),
});

export type TPaymentEventInput = z.infer<typeof paymentEventInputSchema>;

export type TMarketplacePaymentEvent = Omit<TPaymentEventInput, "raw"> & {
	id: string;
	origin: TPaymentEventOrigin;
	rawJson: string;
	createdAt: number;
};
