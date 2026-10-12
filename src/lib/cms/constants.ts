import { A } from "@mobily/ts-belt";

export const CMS_ARTICLE_STATUS = {
	DRAFT: "draft",
	PUBLISHED: "published",
} as const;

export type TCmsArticleStatus =
	(typeof CMS_ARTICLE_STATUS)[keyof typeof CMS_ARTICLE_STATUS];

export const CMS_ARTICLE_STATUSES = [
	CMS_ARTICLE_STATUS.DRAFT,
	CMS_ARTICLE_STATUS.PUBLISHED,
] as const;

export const CMS_MEDIA_MIME = {
	PNG: "image/png",
	JPEG: "image/jpeg",
	WEBP: "image/webp",
} as const;

export type TCmsMediaMime =
	(typeof CMS_MEDIA_MIME)[keyof typeof CMS_MEDIA_MIME];

export const CMS_MEDIA_MIMES: readonly TCmsMediaMime[] = [
	CMS_MEDIA_MIME.PNG,
	CMS_MEDIA_MIME.JPEG,
	CMS_MEDIA_MIME.WEBP,
];

export const isCmsMediaMime = (value: string): value is TCmsMediaMime =>
	A.includes(CMS_MEDIA_MIMES as readonly string[], value);

export const CMS_LOGIN_LIMIT = {
	WINDOW_MS: 900_000,
	WINDOW_SECONDS: 900,
	PER_CLIENT: 5,
	TOTAL: 30,
} as const;

export const CMS_MEDIA_FIELD = "file";

export const CMS_SEED_PREFIX = "seed:";

export const CMS_COOKIE_NAME = "weaveward_cms";

export const CMS_SESSION_SECONDS = 8 * 60 * 60;

export const MAX_MEDIA_BYTES = 5_000_000;

export const MAX_D1_MEDIA_BYTES = 1_900_000;

export const CMS_BODY_BYTES = 256_000;

export const CMS_SMALL_BODY_BYTES = 4096;

export const CMS_MARKDOWN_MAX_LENGTH = 150_000;
