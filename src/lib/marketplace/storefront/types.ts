import type {
	TAssetStatus,
	TLicenseTier,
	TProductSource,
	TPurchaseOption,
} from "../constants";
import type {
	TProductGalleryImage,
	TProductPaletteSwatch,
	TProductPreview,
} from "../schema/media";

export type TStorefrontCard = {
	slug: string;
	name: string;
	tagline: string;
	categorySlug: string;
	categoryName: string | null;
	source: TProductSource;
	thumbnail: string | null;
	fromPriceIdr: number | null;
	purchasable: readonly TPurchaseOption[];
	featured: boolean;
};

export type TStorefrontOption = {
	option: TPurchaseOption;
	purchasable: boolean;
	basePriceIdr: number | null;
	assetStatus: TAssetStatus;
};

export type TStorefrontRelease = {
	version: string;
	notes: string;
	releasedAt: number;
};

export type TStorefrontFile = {
	sizeBytes: number | null;
	ready: boolean;
};

export type TStorefrontProduct = TStorefrontCard & {
	description: string;
	studySlug: string | null;
	preview: readonly TProductPreview[];
	gallery: readonly TProductGalleryImage[];
	liveDemoUrl: string | null;
	stack: readonly string[];
	highlights: readonly string[];
	palette: readonly TProductPaletteSwatch[];
	designFile: TStorefrontFile;
	sourceFile: TStorefrontFile;
	options: readonly TStorefrontOption[];
	releases: readonly TStorefrontRelease[];
	updatedAt: number;
	publishedAt: number | null;
};

export type TStorefrontLicense = {
	tier: TLicenseTier;
	name: string;
	multiplierBp: number;
	summary: string;
	terms: string;
};

export type TStorefrontCategory = {
	slug: string;
	name: string;
	description: string;
	productCount: number;
};

export type TStorefrontHome = {
	total: number;
	categories: readonly TStorefrontCategory[];
	featured: readonly TStorefrontCard[];
	popular: readonly TStorefrontCard[];
	recent: readonly TStorefrontCard[];
	priceFloorIdr: number | null;
};

export type TStorefrontCatalog = {
	items: readonly TStorefrontCard[];
	total: number;
	page: number;
	pageCount: number;
	categories: readonly TStorefrontCategory[];
};

export type TStorefrontProductPage = {
	product: TStorefrontProduct;
	licenses: readonly TStorefrontLicense[];
	related: readonly TStorefrontCard[];
};
