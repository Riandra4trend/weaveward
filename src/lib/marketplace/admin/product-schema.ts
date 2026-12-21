import { A } from "@mobily/ts-belt";
import { z } from "zod";
import {
	CATALOG_PAGING,
	PRODUCT_SOURCE,
	PRODUCT_STATUS,
	PURCHASE_OPTION,
	PURCHASE_OPTIONS,
	type TPurchaseOption,
} from "../constants";
import {
	releaseInputSchema,
	type TMarketplaceRelease,
} from "../schema/fulfilment";
import {
	productInputSchema,
	slugSchema,
	type TMarketplacePrice,
	type TMarketplaceProduct,
} from "../schema/product";
import { ADMIN_PAGING } from "./constants";
import type { TOptionReadiness, TPriceAmounts } from "./publish-guard";

const amountSchema = z.number().int().nonnegative().nullable();

export const adminPricesSchema = z.object({
	[PURCHASE_OPTION.DESIGN]: amountSchema,
	[PURCHASE_OPTION.SOURCE]: amountSchema,
	[PURCHASE_OPTION.BUNDLE]: amountSchema,
});

export type TAdminPrices = z.infer<typeof adminPricesSchema>;

export const adminProductInputSchema = productInputSchema
	.omit({
		designObjectKey: true,
		designFileSize: true,
		sourceObjectKey: true,
		sourceFileSize: true,
	})
	.extend({ prices: adminPricesSchema });

export type TAdminProductInput = z.infer<typeof adminProductInputSchema>;

export type TAdminProductInputValues = z.input<typeof adminProductInputSchema>;

export const adminProductQuerySchema = z.object({
	search: z.string().trim().max(CATALOG_PAGING.QUERY_MAX).catch("").default(""),
	status: z.enum(PRODUCT_STATUS).optional().catch(undefined),
	source: z.enum(PRODUCT_SOURCE).optional().catch(undefined),
	category: slugSchema.optional().catch(undefined),
	page: z.coerce
		.number()
		.int()
		.min(1)
		.catch(ADMIN_PAGING.FIRST_PAGE)
		.default(ADMIN_PAGING.FIRST_PAGE),
});

export type TAdminProductQuery = z.infer<typeof adminProductQuerySchema>;

export type TAdminProductQueryInput = z.input<typeof adminProductQuerySchema>;

export type TAdminProductDetail = {
	product: TMarketplaceProduct;
	prices: TMarketplacePrice[];
	releases: TMarketplaceRelease[];
	readiness: TOptionReadiness[];
	publishable: boolean;
};

export const adminReleaseInputSchema = z.object({
	version: releaseInputSchema.shape.version,
	notes: releaseInputSchema.shape.notes,
	notifyBuyers: z.boolean().default(false),
});

export type TAdminReleaseInput = z.infer<typeof adminReleaseInputSchema>;

export type TAdminReleaseInputValues = z.input<typeof adminReleaseInputSchema>;

export type TAdminReleaseResult = {
	release: TMarketplaceRelease;
	notified: number;
};

export const priceAmountsFrom = (prices: TAdminPrices): TPriceAmounts[] => [
	...A.filterMap(
		PURCHASE_OPTIONS,
		(option: TPurchaseOption): TPriceAmounts | undefined => {
			const amountIdr = prices[option];
			return amountIdr === null ? undefined : { option, amountIdr };
		},
	),
];
