export const HTTP_STATUS = {
	OK: 200,
	CREATED: 201,
	ACCEPTED: 202,
	NO_CONTENT: 204,
	BAD_REQUEST: 400,
	UNAUTHORIZED: 401,
	FORBIDDEN: 403,
	NOT_FOUND: 404,
	CONFLICT: 409,
	PAYLOAD_TOO_LARGE: 413,
	UNSUPPORTED_MEDIA_TYPE: 415,
	UNPROCESSABLE_ENTITY: 422,
	TOO_MANY_REQUESTS: 429,
	INTERNAL_SERVER_ERROR: 500,
	SERVICE_UNAVAILABLE: 503,
	INSUFFICIENT_STORAGE: 507,
} as const;

export type THttpStatus = (typeof HTTP_STATUS)[keyof typeof HTTP_STATUS];

export const HTTP_HEADER = {
	ACCEPT: "accept",
	AUTHORIZATION: "Authorization",
	CACHE_CONTROL: "Cache-Control",
	CF_CONNECTING_IP: "cf-connecting-ip",
	CF_RAY: "cf-ray",
	CONTENT_LENGTH: "content-length",
	CONTENT_TYPE: "Content-Type",
	COOKIE: "cookie",
	FORWARDED_FOR: "x-forwarded-for",
	HOST: "host",
	LINK: "Link",
	ORIGIN: "origin",
	REQUEST_ID: "X-Request-Id",
	RETRY_AFTER: "Retry-After",
	ROBOTS_TAG: "X-Robots-Tag",
	SEC_FETCH_SITE: "sec-fetch-site",
	VARY: "Vary",
} as const;

export const CONTENT_TYPE = {
	JSON: "application/json",
	JSON_UTF8: "application/json; charset=utf-8",
	FEED_JSON: "application/feed+json; charset=utf-8",
	MARKDOWN: "text/markdown; charset=utf-8",
	PLAIN_TEXT: "text/plain; charset=utf-8",
	RSS: "application/rss+xml; charset=utf-8",
} as const;

export const MEDIA_TYPE = {
	RSS: "application/rss+xml",
	JSON_FEED: "application/feed+json",
	MARKDOWN: "text/markdown",
	PLAIN_TEXT: "text/plain",
} as const;

export const VARY_ON = {
	ACCEPT: "Accept",
	NEXT_ROUTER:
		"rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch",
} as const;

export const LINK_RELATION = {
	CANONICAL: "canonical",
	DESCRIBED_BY: "describedby",
} as const;

export const ROBOTS_DIRECTIVE = {
	NOINDEX: "noindex",
	NOINDEX_NOFOLLOW: "noindex, nofollow",
} as const;

export const CACHE_CONTROL = {
	NO_STORE: "no-store",
	PRIVATE_NO_STORE: "private, no-store, max-age=0",
	PUBLIC_HOUR: "public, max-age=3600, stale-while-revalidate=86400",
} as const;
