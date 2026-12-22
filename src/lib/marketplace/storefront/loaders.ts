import "server-only";
import { A } from "@mobily/ts-belt";
import { cache } from "react";
import {
	CATALOG_PAGING,
	CATALOG_SORT,
	PRODUCT_LIMIT,
	PRODUCT_STATUS,
	type TCatalogSort,
} from "../constants";
import { marketplaceDatabase, type TMarketplaceDatabase } from "../database";
import { marketplaceEnvironment } from "../environment";
import { getProductListing, listProducts } from "../repository/catalog";
import {
	listCategories,
	listCategoriesWithCounts,
} from "../repository/categories";
import { listActiveLicenses } from "../repository/licenses";
import { listPricesForProducts } from "../repository/prices";
import { listRelatedProducts } from "../repository/products";
import { listReleases } from "../repository/releases";
import type {
	TMarketplaceProduct,
	TMarketplaceProductListing,
} from "../schema/product";
import type { TCatalogState } from "./catalog-query";
import type {
	TStorefrontCard,
	TStorefrontCatalog,
	TStorefrontHome,
	TStorefrontLicense,
	TStorefrontProductPage,
} from "./types";
import { TEMPLATE_PREVIEWS_LIVE, visibleLiveDemoUrl } from "./live-demo";
import {
	categoryNames,
	type TCategoryNames,
	toStorefrontCard,
	toStorefrontCategory,
	toStorefrontLicense,
	toStorefrontProduct,
	withListingPrices,
} from "./view";

const HOME_ROW_SIZE = 4;
const PUBLISHED = [PRODUCT_STATUS.PUBLISHED];

const cards = (
	listings: readonly TMarketplaceProductListing[],
	names: TCategoryNames,
): readonly TStorefrontCard[] =>
	A.map(
		listings,
		(listing: TMarketplaceProductListing): TStorefrontCard =>
			toStorefrontCard(listing, names),
	);

const homeRow = async (
	db: TMarketplaceDatabase,
	sort: TCatalogSort,
	pageSize: number,
): Promise<readonly TMarketplaceProductListing[]> =>
	(await listProducts(db, { sort, pageSize })).items;

export const loadStorefrontHome = async (): Promise<TStorefrontHome> => {
	const db = await marketplaceDatabase();
	const [categories, featured, popular, recent, cheapest] = await Promise.all([
		listCategoriesWithCounts(db, PUBLISHED),
		homeRow(db, CATALOG_SORT.FEATURED, HOME_ROW_SIZE),
		homeRow(db, CATALOG_SORT.POPULAR, HOME_ROW_SIZE),
		homeRow(db, CATALOG_SORT.NEWEST, HOME_ROW_SIZE),
		listProducts(db, { sort: CATALOG_SORT.PRICE_ASC, pageSize: 1 }),
	]);
	const names = categoryNames(categories);
	return {
		total: cheapest.total,
		categories: A.map(
			A.filter(categories, (category): boolean => category.productCount > 0),
			toStorefrontCategory,
		),
		featured: cards(
			A.filter(featured, (listing): boolean => listing.featured),
			names,
		),
		popular: cards(popular, names),
		recent: cards(recent, names),
		priceFloorIdr: A.head(cheapest.items)?.fromPriceIdr ?? null,
	};
};

export const loadStorefrontCatalog = async (
	state: TCatalogState,
): Promise<TStorefrontCatalog> => {
	const db = await marketplaceDatabase();
	const [categories, page] = await Promise.all([
		listCategoriesWithCounts(db, PUBLISHED),
		listProducts(db, {
			query: state.query,
			filters: [...state.filters],
			categorySlug: state.categorySlug ?? undefined,
			minPriceIdr: state.minPriceIdr ?? undefined,
			maxPriceIdr: state.maxPriceIdr ?? undefined,
			sort: state.sort,
			page: state.page,
			pageSize: CATALOG_PAGING.DEFAULT_PAGE_SIZE,
		}),
	]);
	return {
		items: cards(page.items, categoryNames(categories)),
		total: page.total,
		page: page.page,
		pageCount: page.pageCount,
		categories: A.map(categories, toStorefrontCategory),
	};
};

const relatedCards = async (
	db: TMarketplaceDatabase,
	product: TMarketplaceProduct,
	names: TCategoryNames,
): Promise<readonly TStorefrontCard[]> => {
	const related = await listRelatedProducts(
		db,
		product,
		PRODUCT_LIMIT.RELATED_DEFAULT,
	);
	const prices = await listPricesForProducts(
		db,
		A.map(related, (entry: TMarketplaceProduct): string => entry.id),
	);
	return A.map(
		related,
		(entry: TMarketplaceProduct): TStorefrontCard =>
			toStorefrontCard(withListingPrices(entry, prices), names),
	);
};

export const loadPublishedListing = cache(
	async (slug: string): Promise<TMarketplaceProductListing | null> => {
		const listing = await getProductListing(await marketplaceDatabase(), slug);
		return listing?.status === PRODUCT_STATUS.PUBLISHED ? listing : null;
	},
);

export const loadStorefrontProductPage = cache(
	async (slug: string): Promise<TStorefrontProductPage | null> => {
		const listing = await loadPublishedListing(slug);
		if (!listing) {
			return null;
		}
		const db = await marketplaceDatabase();
		const [categories, licenses, releases] = await Promise.all([
			listCategories(db),
			listActiveLicenses(db),
			listReleases(db, listing.id),
		]);
		const names = categoryNames(categories);
		return {
			product: {
				...toStorefrontProduct(listing, names, releases),
				liveDemoUrl: visibleLiveDemoUrl(
					listing.liveDemoUrl,
					marketplaceEnvironment().env.MARKETPLACE_TEMPLATE_PREVIEWS_LIVE ===
						TEMPLATE_PREVIEWS_LIVE,
				),
			},
			licenses: A.map(licenses, toStorefrontLicense),
			related: await relatedCards(db, listing, names),
		};
	},
);

export const loadStorefrontLicenses = async (): Promise<
	readonly TStorefrontLicense[]
> =>
	A.map(
		await listActiveLicenses(await marketplaceDatabase()),
		toStorefrontLicense,
	);
