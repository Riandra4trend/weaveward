import { MARKETPLACE_PATH } from "./marketplace-routes";

export * from "./marketplace-routes";

export const ROUTE = {
	HOME: "/",
	HOME_MARKDOWN: "/index.md",
	SERVICES: "/services",
	WORK: "/work",
	INDUSTRIES: "/industries",
	ABOUT: "/about",
	ARTICLES: "/blog",
	LEGACY_ARTICLES: "/articles",
	CONTACT: "/contact",
	CONTACT_THANK_YOU: "/contact/thank-you",
	PRIVACY: "/privacy",
	TERMS: "/terms",
	ADMIN: "/admin",
	ADMIN_LOGIN: "/admin/login",
	HEALTH: "/health",
	SITEMAP: "/sitemap.xml",
	ROBOTS: "/robots.txt",
	RSS: "/blog/rss.xml",
	FEED_JSON: "/feed.json",
	LLMS: "/llms.txt",
	LLMS_FULL: "/llms-full.txt",
	MARKDOWN: "/md",
	API: "/api/",
	API_LEADS: "/api/leads",
	API_CMS_MEDIA: "/api/cms-media/",
	BRAND_MARK: "/brand/mark.svg",
	BRAND_LOGO: "/brand/logo-512.png",
	BRAND_SOCIAL: "/brand/social.png",
	MARKETPLACE: MARKETPLACE_PATH.ROOT,
	MARKETPLACE_CATALOG: MARKETPLACE_PATH.CATALOG,
	MARKETPLACE_LICENSES: MARKETPLACE_PATH.LICENSES,
	MARKETPLACE_CART: MARKETPLACE_PATH.CART,
	MARKETPLACE_CHECKOUT: MARKETPLACE_PATH.CHECKOUT,
	MARKETPLACE_ORDERS: MARKETPLACE_PATH.ORDERS,
	MARKETPLACE_ACCOUNT: MARKETPLACE_PATH.ACCOUNT,
	MARKETPLACE_ACCOUNT_LOGIN: MARKETPLACE_PATH.ACCOUNT_LOGIN,
	MARKETPLACE_ACCOUNT_REGISTER: MARKETPLACE_PATH.ACCOUNT_REGISTER,
	MARKETPLACE_ACCOUNT_VERIFY: MARKETPLACE_PATH.ACCOUNT_VERIFY,
	MARKETPLACE_ACCOUNT_FORGOT: MARKETPLACE_PATH.ACCOUNT_FORGOT,
	MARKETPLACE_ACCOUNT_RESET: MARKETPLACE_PATH.ACCOUNT_RESET,
	ADMIN_MARKETPLACE: MARKETPLACE_PATH.ADMIN,
	API_MARKETPLACE: MARKETPLACE_PATH.API,
} as const;

export type TRoute = (typeof ROUTE)[keyof typeof ROUTE];

export const MARKDOWN_EXTENSION = ".md";

export const MARKDOWN_INDEX_SEGMENT = "index";

export const PATH_SEPARATOR = "/";

export const servicePath = (slug: string): string =>
	`${ROUTE.SERVICES}/${slug}`;

export const industryPath = (slug: string): string =>
	`${ROUTE.INDUSTRIES}/${slug}`;

export const workPath = (slug: string): string => `${ROUTE.WORK}/${slug}`;

export const WORK_SERVICE_PARAM = "service";

export const workServicePath = (slug: string): string =>
	`${ROUTE.WORK}?${new URLSearchParams({ [WORK_SERVICE_PARAM]: slug })}`;

export const articlePath = (slug: string): string =>
	`${ROUTE.ARTICLES}/${slug}`;

export const articleCategoryPath = (slug: string): string =>
	`${ROUTE.ARTICLES}/category/${slug}`;

export const articleTagPath = (tag: string): string =>
	`${ROUTE.ARTICLES}/tag/${encodeURIComponent(tag)}`;

export const markdownPath = (path: string): string =>
	path === ROUTE.HOME ? ROUTE.HOME_MARKDOWN : `${path}${MARKDOWN_EXTENSION}`;

export const anchorPath = (id: string): string => `#${id}`;
