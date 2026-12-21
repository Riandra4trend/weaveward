import { A, D, O } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import {
	ASSET_STATUS,
	PURCHASE_OPTION,
	PURCHASE_OPTIONS,
	type TAssetStatus,
	type TPurchaseOption,
} from "../constants";
import {
	fromPrice,
	isOptionPurchasable,
	optionPrice,
	purchasableOptions,
} from "../pricing";
import type {
	TMarketplaceCategory,
	TMarketplaceCategoryCount,
	TMarketplaceLicense,
} from "../schema/commerce";
import type { TMarketplaceRelease } from "../schema/fulfilment";
import type {
	TMarketplacePrice,
	TMarketplaceProduct,
	TMarketplaceProductListing,
} from "../schema/product";
import type {
	TStorefrontCard,
	TStorefrontCategory,
	TStorefrontLicense,
	TStorefrontOption,
	TStorefrontProduct,
	TStorefrontRelease,
} from "./types";

export type TCategoryNames = Readonly<Record<string, string>>;

const SLUG_LABEL = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const STATUS_RANK: Readonly<Record<TAssetStatus, number>> = {
	[ASSET_STATUS.AVAILABLE]: 0,
	[ASSET_STATUS.PENDING]: 1,
	[ASSET_STATUS.REVIEW]: 2,
	[ASSET_STATUS.UNAVAILABLE]: 3,
};

export const categoryNames = (
	categories: readonly TMarketplaceCategory[],
): TCategoryNames =>
	D.fromPairs(
		A.map(categories, (category: TMarketplaceCategory): [string, string] => [
			category.slug,
			category.name,
		]),
	);

export const withListingPrices = (
	product: TMarketplaceProduct,
	prices: readonly TMarketplacePrice[],
): TMarketplaceProductListing => {
	const own = A.filter(
		prices,
		(price: TMarketplacePrice): boolean => price.productId === product.id,
	);
	return {
		...product,
		prices: [...own],
		fromPriceIdr: fromPrice(product, own),
	};
};

export const toStorefrontCard = (
	listing: TMarketplaceProductListing,
	names: TCategoryNames,
): TStorefrontCard => ({
	slug: listing.slug,
	name: listing.name,
	tagline: listing.tagline,
	categorySlug: listing.categorySlug,
	categoryName: O.toNullable(D.get(names, listing.categorySlug)),
	source: listing.source,
	thumbnail: listing.thumbnail,
	fromPriceIdr: listing.fromPriceIdr,
	purchasable: purchasableOptions(listing, listing.prices),
	featured: listing.featured,
});

const fileStatus = (status: TAssetStatus, key: string | null): TAssetStatus =>
	status === ASSET_STATUS.AVAILABLE && key === null
		? ASSET_STATUS.PENDING
		: status;

const worstStatus = (
	first: TAssetStatus,
	second: TAssetStatus,
): TAssetStatus => (STATUS_RANK[first] >= STATUS_RANK[second] ? first : second);

export const optionAssetStatus = (
	product: TMarketplaceProduct,
	option: TPurchaseOption,
): TAssetStatus => {
	const design = fileStatus(product.figmaStatus, product.designObjectKey);
	const source = fileStatus(product.sourceStatus, product.sourceObjectKey);
	return match(option)
		.with(PURCHASE_OPTION.DESIGN, (): TAssetStatus => design)
		.with(PURCHASE_OPTION.SOURCE, (): TAssetStatus => source)
		.with(
			PURCHASE_OPTION.BUNDLE,
			(): TAssetStatus => worstStatus(design, source),
		)
		.exhaustive();
};

export const storefrontOptions = (
	listing: TMarketplaceProductListing,
): readonly TStorefrontOption[] =>
	A.map(
		PURCHASE_OPTIONS,
		(option: TPurchaseOption): TStorefrontOption => ({
			option,
			purchasable: isOptionPurchasable(listing, listing.prices, option),
			basePriceIdr: optionPrice(listing.prices, option),
			assetStatus: optionAssetStatus(listing, option),
		}),
	);

export const productHighlights = (tags: readonly string[]): readonly string[] =>
	A.reject(tags, (tag: string): boolean => SLUG_LABEL.test(tag));

const toRelease = (release: TMarketplaceRelease): TStorefrontRelease => ({
	version: release.version,
	notes: release.notes,
	releasedAt: release.releasedAt,
});

export const toStorefrontProduct = (
	listing: TMarketplaceProductListing,
	names: TCategoryNames,
	releases: readonly TMarketplaceRelease[],
): TStorefrontProduct => ({
	...toStorefrontCard(listing, names),
	description: listing.description,
	studySlug: listing.studySlug,
	preview: listing.preview,
	gallery: listing.gallery,
	liveDemoUrl: listing.liveDemoUrl,
	stack: listing.stack,
	highlights: productHighlights(listing.tags),
	palette: listing.palette,
	designFile: {
		sizeBytes: listing.designFileSize,
		ready: listing.designObjectKey !== null,
	},
	sourceFile: {
		sizeBytes: listing.sourceFileSize,
		ready: listing.sourceObjectKey !== null,
	},
	options: storefrontOptions(listing),
	releases: A.map(releases, toRelease),
	updatedAt: listing.updatedAt,
	publishedAt: listing.publishedAt,
});

export const toStorefrontLicense = (
	license: TMarketplaceLicense,
): TStorefrontLicense => ({
	tier: license.tier,
	name: license.name,
	multiplierBp: license.multiplierBp,
	summary: license.summary,
	terms: license.terms,
});

export const toStorefrontCategory = (
	category: TMarketplaceCategoryCount,
): TStorefrontCategory => ({
	slug: category.slug,
	name: category.name,
	description: category.description,
	productCount: category.productCount,
});
