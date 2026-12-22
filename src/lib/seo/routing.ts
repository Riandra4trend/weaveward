import { A, S } from "@mobily/ts-belt";
import type {
	Header,
	Redirect,
	Rewrite,
	RouteHas,
} from "next/dist/lib/load-custom-routes";
import { SITE_DOMAIN } from "../../content/site";
import {
	HTTP_HEADER,
	MEDIA_TYPE,
	ROBOTS_DIRECTIVE,
	VARY_ON,
} from "../../shared/http";
import {
	MARKDOWN_EXTENSION,
	MARKDOWN_INDEX_SEGMENT,
	PATH_SEPARATOR,
	ROUTE,
} from "../../shared/routes";
import { renamedRedirects } from "./renamed-redirects";

export type TRewriteRules = {
	beforeFiles: Rewrite[];
	afterFiles: Rewrite[];
	fallback: Rewrite[];
};

type TResponseHeader = Header["headers"][number];

const HAS_TYPE = { HEADER: "header", HOST: "host" } as const;

const ALTERNATION = "|";
const ANY_PATH = "/:path*";
const SLUG_SOURCE = "/:slug([a-z0-9-]+)";
const HTTPS_SCHEME = "https://";
const WWW_PREFIX = "www.";
const DOT = /\./g;
const ESCAPED_DOT = "\\.";
const ESCAPED_MARKDOWN_EXTENSION = S.replaceByRe(
	MARKDOWN_EXTENSION,
	DOT,
	ESCAPED_DOT,
);

const SECTION_ROUTES: readonly string[] = [
	ROUTE.SERVICES,
	ROUTE.INDUSTRIES,
	ROUTE.WORK,
	ROUTE.ARTICLES,
];

const PAGE_ROUTES: readonly string[] = [
	ROUTE.ABOUT,
	ROUTE.CONTACT,
	ROUTE.SERVICES,
	ROUTE.INDUSTRIES,
	ROUTE.WORK,
	ROUTE.ARTICLES,
	ROUTE.PRIVACY,
	ROUTE.TERMS,
];

const segmentOf = (route: string): string =>
	S.sliceToEnd(route, PATH_SEPARATOR.length);

const alternation = (routes: readonly string[]): string =>
	A.join(A.map(routes, segmentOf), ALTERNATION);

const SECTION_SOURCE = `${PATH_SEPARATOR}:section(${alternation(SECTION_ROUTES)})`;
const PAGE_SOURCE = `${PATH_SEPARATOR}:page(${alternation(PAGE_ROUTES)})`;
const DETAIL_SOURCE = `${SECTION_SOURCE}${SLUG_SOURCE}`;
const INDEX_MARKDOWN_SOURCE = `${PATH_SEPARATOR}${MARKDOWN_INDEX_SEGMENT}${ESCAPED_MARKDOWN_EXTENSION}`;

const DETAIL_TWIN = `${ROUTE.MARKDOWN}/:section/:slug`;
const PAGE_TWIN = `${ROUTE.MARKDOWN}/:page`;
const INDEX_TWIN = `${ROUTE.MARKDOWN}${PATH_SEPARATOR}${MARKDOWN_INDEX_SEGMENT}`;

const API_MEDIA_SEGMENT = S.sliceToEnd(ROUTE.API_CMS_MEDIA, ROUTE.API.length);
const API_OUTSIDE_MEDIA_SOURCE = `${ROUTE.API}:path((?!${API_MEDIA_SEGMENT}).*)`;

const ACCEPTS_MARKDOWN: RouteHas = {
	type: HAS_TYPE.HEADER,
	key: HTTP_HEADER.ACCEPT,
	value: `(.*)${MEDIA_TYPE.MARKDOWN}(.*)`,
};

const WWW_HOST: RouteHas = {
	type: HAS_TYPE.HOST,
	value: S.replaceByRe(`${WWW_PREFIX}${SITE_DOMAIN}`, DOT, ESCAPED_DOT),
};

const VARY_SEPARATOR = ", ";

const VARY_ACCEPT: TResponseHeader = {
	key: HTTP_HEADER.VARY,
	value: `${VARY_ON.ACCEPT}${VARY_SEPARATOR}${VARY_ON.NEXT_ROUTER}`,
};

const NOINDEX: TResponseHeader = {
	key: HTTP_HEADER.ROBOTS_TAG,
	value: ROBOTS_DIRECTIVE.NOINDEX,
};

const NOINDEX_NOFOLLOW: TResponseHeader = {
	key: HTTP_HEADER.ROBOTS_TAG,
	value: ROBOTS_DIRECTIVE.NOINDEX_NOFOLLOW,
};

const negotiated = (source: string, destination: string): Rewrite => ({
	source,
	destination,
	has: [ACCEPTS_MARKDOWN],
});

export const seoRewrites = (): TRewriteRules => ({
	beforeFiles: [
		negotiated(ROUTE.HOME, INDEX_TWIN),
		negotiated(PAGE_SOURCE, PAGE_TWIN),
		negotiated(DETAIL_SOURCE, DETAIL_TWIN),
	],
	afterFiles: [
		{
			source: `${DETAIL_SOURCE}${ESCAPED_MARKDOWN_EXTENSION}`,
			destination: DETAIL_TWIN,
		},
		{
			source: `${PAGE_SOURCE}${ESCAPED_MARKDOWN_EXTENSION}`,
			destination: PAGE_TWIN,
		},
		{ source: INDEX_MARKDOWN_SOURCE, destination: INDEX_TWIN },
	],
	fallback: [],
});

export const seoRedirects = (): Redirect[] => [
	{
		source: ANY_PATH,
		has: [WWW_HOST],
		destination: `${HTTPS_SCHEME}${SITE_DOMAIN}${ANY_PATH}`,
		permanent: true,
	},
	{
		source: `${ROUTE.LEGACY_ARTICLES}${ANY_PATH}`,
		destination: `${ROUTE.ARTICLES}${ANY_PATH}`,
		permanent: true,
	},
	...renamedRedirects(),
];

const PRIVATE_MARKETPLACE_ROUTES: readonly string[] = [
	ROUTE.MARKETPLACE_CART,
	ROUTE.MARKETPLACE_CHECKOUT,
	ROUTE.MARKETPLACE_ORDERS,
	ROUTE.MARKETPLACE_ACCOUNT,
];

export const seoHeaders = (): Header[] => [
	{ source: ROUTE.HOME, headers: [VARY_ACCEPT] },
	{ source: PAGE_SOURCE, headers: [VARY_ACCEPT] },
	{ source: DETAIL_SOURCE, headers: [VARY_ACCEPT] },
	{ source: `${ROUTE.ADMIN}${ANY_PATH}`, headers: [NOINDEX_NOFOLLOW] },
	{ source: API_OUTSIDE_MEDIA_SOURCE, headers: [NOINDEX_NOFOLLOW] },
	{ source: ROUTE.HEALTH, headers: [NOINDEX_NOFOLLOW] },
	{ source: ROUTE.CONTACT_THANK_YOU, headers: [NOINDEX] },
	...A.map(
		PRIVATE_MARKETPLACE_ROUTES,
		(route: string): Header => ({
			source: `${route}${ANY_PATH}`,
			headers: [NOINDEX_NOFOLLOW],
		}),
	),
];
