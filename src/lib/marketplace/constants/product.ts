import { D } from "@mobily/ts-belt";

export const PRODUCT_STATUS = {
	DRAFT: "draft",
	PUBLISHED: "published",
	ARCHIVED: "archived",
} as const;

export type TProductStatus =
	(typeof PRODUCT_STATUS)[keyof typeof PRODUCT_STATUS];

export const PRODUCT_STATUSES: readonly TProductStatus[] =
	D.values(PRODUCT_STATUS);

export const PRODUCT_SOURCE = {
	EXISTING: "existing",
	TEMPLATE: "template",
} as const;

export type TProductSource =
	(typeof PRODUCT_SOURCE)[keyof typeof PRODUCT_SOURCE];

export const PRODUCT_SOURCES: readonly TProductSource[] =
	D.values(PRODUCT_SOURCE);

export const ASSET_STATUS = {
	AVAILABLE: "available",
	PENDING: "pending",
	REVIEW: "review",
	UNAVAILABLE: "unavailable",
} as const;

export type TAssetStatus = (typeof ASSET_STATUS)[keyof typeof ASSET_STATUS];

export const ASSET_STATUSES: readonly TAssetStatus[] = D.values(ASSET_STATUS);

export const PURCHASE_OPTION = {
	DESIGN: "design",
	SOURCE: "source",
	BUNDLE: "bundle",
} as const;

export type TPurchaseOption =
	(typeof PURCHASE_OPTION)[keyof typeof PURCHASE_OPTION];

export const PURCHASE_OPTIONS: readonly TPurchaseOption[] =
	D.values(PURCHASE_OPTION);

export const LICENSE_TIER = {
	PERSONAL: "personal",
	COMMERCIAL: "commercial",
	EXTENDED: "extended",
	AGENCY: "agency",
} as const;

export type TLicenseTier = (typeof LICENSE_TIER)[keyof typeof LICENSE_TIER];

export const LICENSE_TIERS: readonly TLicenseTier[] = D.values(LICENSE_TIER);

export const CATEGORY_SLUG = {
	ECOMMERCE: "e-commerce",
	COMPANY_PROFILE: "company-profile",
	WEB_APPLICATION: "web-application",
	BUSINESS_WEBSITE: "business-website",
	BOOKING: "booking",
	THREE_D_EXPERIENCE: "3d-experience",
	BUSINESS_APP: "business-app",
} as const;

export type TCategorySlug = (typeof CATEGORY_SLUG)[keyof typeof CATEGORY_SLUG];

export const CATEGORY_SLUGS: readonly TCategorySlug[] = D.values(CATEGORY_SLUG);

export const DEVICE_CAPTURE = {
	LAPTOP: "laptop",
	TABLET: "tablet",
	MOBILE: "mobile",
} as const;

export type TDeviceCapture =
	(typeof DEVICE_CAPTURE)[keyof typeof DEVICE_CAPTURE];

export const PRODUCT_LIMIT = {
	SLUG_MAX: 120,
	NAME_MAX: 120,
	TAGLINE_MAX: 240,
	DESCRIPTION_MAX: 8000,
	NOTES_MAX: 4000,
	URL_MAX: 2000,
	ALT_MAX: 1000,
	CAPTION_MAX: 500,
	LIST_MAX: 64,
	RELATED_DEFAULT: 3,
} as const;

export const BASIS_POINTS = 10_000;
