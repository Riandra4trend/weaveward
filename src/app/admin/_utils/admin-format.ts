import { S } from "@mobily/ts-belt";
import { site } from "@/content/site";
import { CMS_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { ARTICLE_QUERY_KEY } from "../_constants/editor";
import { fillMessage } from "./fill-message";

const ADMIN_DATE_LOCALE = "en-GB";
const PROTOCOL_PREFIX = /^https?:\/\//;
const LEADING_SLASH = /^\//;

const adminDateFormat = new Intl.DateTimeFormat(ADMIN_DATE_LOCALE, {
	day: "numeric",
	month: "short",
	year: "numeric",
});

export const formatAdminDate = (date: string): string =>
	date
		? adminDateFormat.format(new Date(date))
		: CMS_MESSAGE.LIBRARY.NOT_PUBLISHED;

export const adminPath = (selection: string | null | undefined): string =>
	selection
		? `${ROUTE.ADMIN}?${ARTICLE_QUERY_KEY}=${encodeURIComponent(selection)}`
		: ROUTE.ADMIN;

export const searchPreviewPath = (slug: string): string =>
	fillMessage(CMS_MESSAGE.EDITOR_SIDEBAR.SEARCH_PATH, {
		host: S.replaceByRe(site.url, PROTOCOL_PREFIX, ""),
		section: S.replaceByRe(ROUTE.ARTICLES, LEADING_SLASH, ""),
		slug: slug || CMS_MESSAGE.EDITOR_SIDEBAR.SLUG_FALLBACK,
	});

export const countLabel = (template: string, count: number): string =>
	fillMessage(template, { count });
