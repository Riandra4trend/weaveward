import { A, O, pipe, S } from "@mobily/ts-belt";
import type {
	TMarketplacePrice,
	TMarketplaceProduct,
	TProductGalleryImage,
	TProductPaletteSwatch,
	TProductPreview,
} from "@/lib/marketplace";
import type {
	TAdminPrices,
	TAdminProductInputValues,
} from "@/lib/marketplace/admin";
import {
	ASSET_STATUS,
	PRODUCT_SOURCE,
	PRODUCT_STATUS,
	PURCHASE_OPTION,
	type TAssetStatus,
	type TProductSource,
	type TProductStatus,
	type TPurchaseOption,
} from "@/lib/marketplace/constants";

export type TPriceTexts = Record<TPurchaseOption, string>;

export type TProductFormValues = {
	slug: string;
	name: string;
	tagline: string;
	description: string;
	categorySlug: string;
	source: TProductSource;
	studySlug: string;
	status: TProductStatus;
	featured: boolean;
	sortOrder: string;
	thumbnail: string | null;
	preview: TProductPreview[];
	gallery: TProductGalleryImage[];
	liveDemoUrl: string;
	figmaUrl: string;
	figmaStatus: TAssetStatus;
	sourceStatus: TAssetStatus;
	repoUrl: string;
	stack: string;
	tags: string;
	palette: TProductPaletteSwatch[];
	reviewNotes: string;
	prices: TPriceTexts;
};

const LIST_SEPARATOR = ",";
const LIST_JOINER = ", ";

const EMPTY_PRICES: TPriceTexts = {
	[PURCHASE_OPTION.DESIGN]: "",
	[PURCHASE_OPTION.SOURCE]: "",
	[PURCHASE_OPTION.BUNDLE]: "",
};

export const blankProductValues = (
	categorySlug: string,
): TProductFormValues => ({
	slug: "",
	name: "",
	tagline: "",
	description: "",
	categorySlug,
	source: PRODUCT_SOURCE.EXISTING,
	studySlug: "",
	status: PRODUCT_STATUS.DRAFT,
	featured: false,
	sortOrder: String(0),
	thumbnail: null,
	preview: [],
	gallery: [],
	liveDemoUrl: "",
	figmaUrl: "",
	figmaStatus: ASSET_STATUS.UNAVAILABLE,
	sourceStatus: ASSET_STATUS.UNAVAILABLE,
	repoUrl: "",
	stack: "",
	tags: "",
	palette: [],
	reviewNotes: "",
	prices: EMPTY_PRICES,
});

const priceText = (
	prices: readonly TMarketplacePrice[],
	option: TPurchaseOption,
): string =>
	pipe(
		A.find(
			prices,
			(price: TMarketplacePrice): boolean => price.option === option,
		),
		O.map((price: TMarketplacePrice): string => String(price.amountIdr)),
		O.getWithDefault<string>(""),
	);

export const productFormValues = (
	product: TMarketplaceProduct,
	prices: readonly TMarketplacePrice[],
): TProductFormValues => ({
	slug: product.slug,
	name: product.name,
	tagline: product.tagline,
	description: product.description,
	categorySlug: product.categorySlug,
	source: product.source,
	studySlug: product.studySlug ?? "",
	status: product.status,
	featured: product.featured,
	sortOrder: String(product.sortOrder),
	thumbnail: product.thumbnail,
	preview: product.preview,
	gallery: product.gallery,
	liveDemoUrl: product.liveDemoUrl ?? "",
	figmaUrl: product.figmaUrl ?? "",
	figmaStatus: product.figmaStatus,
	sourceStatus: product.sourceStatus,
	repoUrl: product.repoUrl ?? "",
	stack: A.join(product.stack, LIST_JOINER),
	tags: A.join(product.tags, LIST_JOINER),
	palette: product.palette,
	reviewNotes: product.reviewNotes,
	prices: {
		[PURCHASE_OPTION.DESIGN]: priceText(prices, PURCHASE_OPTION.DESIGN),
		[PURCHASE_OPTION.SOURCE]: priceText(prices, PURCHASE_OPTION.SOURCE),
		[PURCHASE_OPTION.BUNDLE]: priceText(prices, PURCHASE_OPTION.BUNDLE),
	},
});

const textOrNull = (value: string): string | null =>
	S.isEmpty(S.trim(value)) ? null : S.trim(value);

const listOf = (value: string): string[] => [
	...pipe(
		S.split(value, LIST_SEPARATOR),
		A.map(S.trim),
		A.filter(S.isNotEmpty),
	),
];

const amountOf = (value: string): number | null =>
	S.isEmpty(S.trim(value)) ? null : Number(S.trim(value));

const pricesOf = (prices: TPriceTexts): TAdminPrices => ({
	[PURCHASE_OPTION.DESIGN]: amountOf(prices[PURCHASE_OPTION.DESIGN]),
	[PURCHASE_OPTION.SOURCE]: amountOf(prices[PURCHASE_OPTION.SOURCE]),
	[PURCHASE_OPTION.BUNDLE]: amountOf(prices[PURCHASE_OPTION.BUNDLE]),
});

export const productInput = (
	values: TProductFormValues,
): TAdminProductInputValues => ({
	slug: S.trim(values.slug),
	name: values.name,
	tagline: values.tagline,
	description: values.description,
	categorySlug: values.categorySlug,
	source: values.source,
	studySlug: textOrNull(values.studySlug),
	status: values.status,
	featured: values.featured,
	sortOrder: Number(S.trim(values.sortOrder)),
	thumbnail: values.thumbnail,
	preview: values.preview,
	gallery: values.gallery,
	liveDemoUrl: textOrNull(values.liveDemoUrl),
	figmaUrl: textOrNull(values.figmaUrl),
	figmaStatus: values.figmaStatus,
	sourceStatus: values.sourceStatus,
	repoUrl: textOrNull(values.repoUrl),
	stack: listOf(values.stack),
	tags: listOf(values.tags),
	palette: values.palette,
	reviewNotes: values.reviewNotes,
	prices: pricesOf(values.prices),
});
