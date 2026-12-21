import { D } from "@mobily/ts-belt";
import {
	CATEGORY_SLUG,
	PRODUCT_SOURCE,
	PURCHASE_OPTION,
	type TCategorySlug,
	type TProductSource,
	type TPurchaseOption,
} from "./product";

export const CATALOG_FILTER = {
	ECOMMERCE: "e-commerce",
	COMPANY_PROFILE: "company-profile",
	WEB_APPLICATION: "web-application",
	EXISTING: "existing",
	TEMPLATE: "template",
	DESIGN_ONLY: "design",
	SOURCE_ONLY: "source",
	BUNDLE: "bundle",
} as const;

export type TCatalogFilter =
	(typeof CATALOG_FILTER)[keyof typeof CATALOG_FILTER];

export const CATALOG_FILTERS: readonly TCatalogFilter[] =
	D.values(CATALOG_FILTER);

export const CATALOG_FILTER_CATEGORIES: Readonly<
	Partial<Record<TCatalogFilter, readonly TCategorySlug[]>>
> = {
	[CATALOG_FILTER.ECOMMERCE]: [CATEGORY_SLUG.ECOMMERCE],
	[CATALOG_FILTER.COMPANY_PROFILE]: [
		CATEGORY_SLUG.COMPANY_PROFILE,
		CATEGORY_SLUG.BUSINESS_WEBSITE,
	],
	[CATALOG_FILTER.WEB_APPLICATION]: [
		CATEGORY_SLUG.WEB_APPLICATION,
		CATEGORY_SLUG.BUSINESS_APP,
	],
};

export const CATALOG_FILTER_SOURCES: Readonly<
	Partial<Record<TCatalogFilter, TProductSource>>
> = {
	[CATALOG_FILTER.EXISTING]: PRODUCT_SOURCE.EXISTING,
	[CATALOG_FILTER.TEMPLATE]: PRODUCT_SOURCE.TEMPLATE,
};

export const CATALOG_FILTER_OPTIONS: Readonly<
	Partial<Record<TCatalogFilter, TPurchaseOption>>
> = {
	[CATALOG_FILTER.DESIGN_ONLY]: PURCHASE_OPTION.DESIGN,
	[CATALOG_FILTER.SOURCE_ONLY]: PURCHASE_OPTION.SOURCE,
	[CATALOG_FILTER.BUNDLE]: PURCHASE_OPTION.BUNDLE,
};

export const CATALOG_SORT = {
	FEATURED: "featured",
	POPULAR: "popular",
	NEWEST: "newest",
	PRICE_ASC: "price-asc",
	PRICE_DESC: "price-desc",
} as const;

export type TCatalogSort = (typeof CATALOG_SORT)[keyof typeof CATALOG_SORT];

export const CATALOG_SORTS: readonly TCatalogSort[] = D.values(CATALOG_SORT);

export const CATALOG_PAGING = {
	FIRST_PAGE: 1,
	DEFAULT_PAGE_SIZE: 12,
	MAX_PAGE_SIZE: 48,
	QUERY_MAX: 120,
} as const;
