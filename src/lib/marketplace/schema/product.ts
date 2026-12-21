import { z } from "zod";
import {
	ASSET_STATUS,
	CATALOG_FILTER,
	CATALOG_PAGING,
	CATALOG_SORT,
	PRODUCT_LIMIT,
	PRODUCT_SOURCE,
	PRODUCT_STATUS,
	PURCHASE_OPTION,
	type TAssetStatus,
	type TProductSource,
	type TProductStatus,
	type TPurchaseOption,
} from "../constants";
import {
	galleryListSchema,
	httpsUrlSchema,
	imageReferenceSchema,
	labelListSchema,
	paletteListSchema,
	previewListSchema,
	type TProductGalleryImage,
	type TProductPaletteSwatch,
	type TProductPreview,
} from "./media";
import { fileKeySchema } from "../storage/key";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const slugSchema = z
	.string()
	.trim()
	.min(1)
	.max(PRODUCT_LIMIT.SLUG_MAX)
	.regex(SLUG_PATTERN);

const fileSizeSchema = z.number().int().nonnegative();

const productFieldsSchema = z.object({
	slug: slugSchema,
	name: z.string().trim().min(1).max(PRODUCT_LIMIT.NAME_MAX),
	tagline: z.string().trim().max(PRODUCT_LIMIT.TAGLINE_MAX),
	description: z.string().trim().max(PRODUCT_LIMIT.DESCRIPTION_MAX),
	categorySlug: slugSchema,
	source: z.enum(PRODUCT_SOURCE),
	studySlug: slugSchema.nullable(),
	status: z.enum(PRODUCT_STATUS),
	featured: z.boolean(),
	sortOrder: z.number().int(),
	thumbnail: imageReferenceSchema.nullable(),
	preview: previewListSchema,
	gallery: galleryListSchema,
	liveDemoUrl: httpsUrlSchema.nullable(),
	figmaUrl: httpsUrlSchema.nullable(),
	figmaStatus: z.enum(ASSET_STATUS),
	sourceStatus: z.enum(ASSET_STATUS),
	designObjectKey: fileKeySchema.nullable(),
	designFileSize: fileSizeSchema.nullable(),
	repoUrl: httpsUrlSchema.nullable(),
	sourceObjectKey: fileKeySchema.nullable(),
	sourceFileSize: fileSizeSchema.nullable(),
	stack: labelListSchema,
	tags: labelListSchema,
	palette: paletteListSchema,
	reviewNotes: z.string().trim().max(PRODUCT_LIMIT.NOTES_MAX),
});

const field = productFieldsSchema.shape;

export const productInputSchema = productFieldsSchema.extend({
	tagline: field.tagline.default(""),
	description: field.description.default(""),
	studySlug: field.studySlug.default(null),
	status: field.status.default(PRODUCT_STATUS.DRAFT),
	featured: field.featured.default(false),
	sortOrder: field.sortOrder.default(0),
	thumbnail: field.thumbnail.default(null),
	preview: field.preview.default([]),
	gallery: field.gallery.default([]),
	liveDemoUrl: field.liveDemoUrl.default(null),
	figmaUrl: field.figmaUrl.default(null),
	figmaStatus: field.figmaStatus.default(ASSET_STATUS.UNAVAILABLE),
	sourceStatus: field.sourceStatus.default(ASSET_STATUS.UNAVAILABLE),
	designObjectKey: field.designObjectKey.default(null),
	designFileSize: field.designFileSize.default(null),
	repoUrl: field.repoUrl.default(null),
	sourceObjectKey: field.sourceObjectKey.default(null),
	sourceFileSize: field.sourceFileSize.default(null),
	stack: field.stack.default([]),
	tags: field.tags.default([]),
	palette: field.palette.default([]),
	reviewNotes: field.reviewNotes.default(""),
});

export type TProductInputValues = z.input<typeof productInputSchema>;

export type TProductInput = z.infer<typeof productInputSchema>;

export const productUpdateSchema = productFieldsSchema.partial();

export type TProductUpdate = z.infer<typeof productUpdateSchema>;

export type TMarketplaceProduct = {
	id: string;
	slug: string;
	name: string;
	tagline: string;
	description: string;
	categorySlug: string;
	source: TProductSource;
	studySlug: string | null;
	status: TProductStatus;
	featured: boolean;
	sortOrder: number;
	thumbnail: string | null;
	preview: TProductPreview[];
	gallery: TProductGalleryImage[];
	liveDemoUrl: string | null;
	figmaUrl: string | null;
	figmaStatus: TAssetStatus;
	sourceStatus: TAssetStatus;
	designObjectKey: string | null;
	designFileSize: number | null;
	repoUrl: string | null;
	sourceObjectKey: string | null;
	sourceFileSize: number | null;
	stack: string[];
	tags: string[];
	palette: TProductPaletteSwatch[];
	reviewNotes: string;
	popularity: number;
	createdAt: number;
	updatedAt: number;
	publishedAt: number | null;
};

export type TMarketplacePrice = {
	id: string;
	productId: string;
	option: TPurchaseOption;
	amountIdr: number;
	updatedAt: number;
};

export type TMarketplaceProductListing = TMarketplaceProduct & {
	prices: TMarketplacePrice[];
	fromPriceIdr: number | null;
};

const optionalNumber = z.coerce.number().int().nonnegative().optional();

export const catalogQuerySchema = z.object({
	query: z.string().trim().max(CATALOG_PAGING.QUERY_MAX).default(""),
	filters: z.array(z.enum(CATALOG_FILTER)).default([]),
	categorySlug: slugSchema.optional(),
	minPriceIdr: optionalNumber,
	maxPriceIdr: optionalNumber,
	sort: z.enum(CATALOG_SORT).default(CATALOG_SORT.FEATURED),
	page: z.coerce.number().int().min(1).default(CATALOG_PAGING.FIRST_PAGE),
	pageSize: z.coerce
		.number()
		.int()
		.min(1)
		.max(CATALOG_PAGING.MAX_PAGE_SIZE)
		.default(CATALOG_PAGING.DEFAULT_PAGE_SIZE),
	statuses: z
		.array(z.enum(PRODUCT_STATUS))
		.min(1)
		.default([PRODUCT_STATUS.PUBLISHED]),
});

export type TCatalogQueryInput = z.input<typeof catalogQuerySchema>;

export type TCatalogQuery = z.infer<typeof catalogQuerySchema>;

export type TCatalogPage = {
	items: TMarketplaceProductListing[];
	total: number;
	page: number;
	pageSize: number;
	pageCount: number;
};

export const priceInputSchema = z.object({
	productId: z.string().min(1),
	option: z.enum(PURCHASE_OPTION),
	amountIdr: z.number().int().nonnegative(),
});

export type TPriceInput = z.infer<typeof priceInputSchema>;
