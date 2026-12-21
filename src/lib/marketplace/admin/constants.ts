import { D } from "@mobily/ts-belt";

export const ADMIN_UPLOAD_KIND = {
	THUMBNAIL: "thumbnail",
	GALLERY: "gallery",
	CAPTURE: "capture",
	DESIGN: "design",
	SOURCE: "source",
} as const;

export type TAdminUploadKind =
	(typeof ADMIN_UPLOAD_KIND)[keyof typeof ADMIN_UPLOAD_KIND];

export const ADMIN_UPLOAD_KINDS: readonly TAdminUploadKind[] =
	D.values(ADMIN_UPLOAD_KIND);

export type TAdminImageKind =
	| typeof ADMIN_UPLOAD_KIND.THUMBNAIL
	| typeof ADMIN_UPLOAD_KIND.GALLERY
	| typeof ADMIN_UPLOAD_KIND.CAPTURE;

export type TAdminAssetKind =
	| typeof ADMIN_UPLOAD_KIND.DESIGN
	| typeof ADMIN_UPLOAD_KIND.SOURCE;

export const ADMIN_UPLOAD_LIMIT = {
	ASSET_MAX_BYTES: 95 * 1024 * 1024,
	IMAGE_MAX_BYTES: 5 * 1024 * 1024,
	FILE_NAME_MAX: 255,
} as const;

export const ADMIN_FILE_EXTENSION = {
	FIG: "fig",
	ZIP: "zip",
	PNG: "png",
	JPEG: "jpg",
	WEBP: "webp",
} as const;

export const ADMIN_FILE_CONTENT_TYPE = {
	FIG: "application/octet-stream",
	ZIP: "application/zip",
} as const;

export const MARKETPLACE_MEDIA_PREFIX = "media/";

export const ADMIN_MEDIA_FOLDER = "media/products";

export const ADMIN_ASSET_FOLDER = "products";

export const ADMIN_ANALYTICS = {
	DAY_MS: 86_400_000,
	UTC_OFFSET_MS: 7 * 3_600_000,
	CHART_DAYS: 30,
	WEEK_DAYS: 7,
	MONTH_DAYS: 30,
	TOP_PRODUCTS: 5,
	RECENT_ORDERS: 8,
	REVIEW_QUEUE: 10,
} as const;

export const ADMIN_PAGING = {
	FIRST_PAGE: 1,
	PAGE_SIZE: 25,
	MAX_PAGE_SIZE: 100,
	SEARCH_MAX: 254,
	EMAIL_LOG_FOR_ORDER: 100,
} as const;
