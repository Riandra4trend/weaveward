import { A } from "@mobily/ts-belt";
import { beforeEach, describe, expect, it } from "vitest";
import {
	ASSET_STATUS,
	CATALOG_FILTER,
	CATALOG_SORT,
	CATEGORY_SLUG,
	PRODUCT_SOURCE,
	PRODUCT_STATUS,
	PURCHASE_OPTION,
} from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import type { TMarketplaceProductListing } from "../schema/product";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import { getProductListing, listProducts } from "./catalog";
import { insertPriceIfMissing, setPrice } from "./prices";
import {
	archiveProduct,
	createProduct,
	getProductBySlug,
	listPublishedProductSlugs,
	listRelatedProducts,
	updateProduct,
} from "./products";

const slugs = (
	items: readonly TMarketplaceProductListing[],
): readonly string[] =>
	A.map(items, (item: TMarketplaceProductListing): string => item.slug);

const seed = async (db: TMarketplaceDatabase): Promise<void> => {
	const shop = await createProduct(
		db,
		{
			slug: "shop",
			name: "Shop",
			tags: ["batik"],
			categorySlug: CATEGORY_SLUG.ECOMMERCE,
			source: PRODUCT_SOURCE.EXISTING,
			status: PRODUCT_STATUS.PUBLISHED,
			figmaStatus: ASSET_STATUS.AVAILABLE,
			sourceStatus: ASSET_STATUS.AVAILABLE,
			sourceObjectKey: "products/shop/source.zip",
			featured: true,
		},
		TEST_NOW,
	);
	const clinic = await createProduct(
		db,
		{
			slug: "clinic",
			name: "Clinic",
			categorySlug: CATEGORY_SLUG.BUSINESS_WEBSITE,
			source: PRODUCT_SOURCE.TEMPLATE,
			status: PRODUCT_STATUS.PUBLISHED,
			figmaStatus: ASSET_STATUS.AVAILABLE,
			designObjectKey: "products/clinic/design.fig",
			sourceStatus: ASSET_STATUS.AVAILABLE,
			sourceObjectKey: "products/clinic/source.zip",
		},
		TEST_NOW + 1,
	);
	await createProduct(
		db,
		{
			slug: "draft",
			name: "Draft",
			categorySlug: CATEGORY_SLUG.ECOMMERCE,
			source: PRODUCT_SOURCE.EXISTING,
		},
		TEST_NOW,
	);
	await setPrice(
		db,
		{ productId: shop.id, option: PURCHASE_OPTION.DESIGN, amountIdr: 100 },
		TEST_NOW,
	);
	await setPrice(
		db,
		{ productId: shop.id, option: PURCHASE_OPTION.SOURCE, amountIdr: 2_000 },
		TEST_NOW,
	);
	await setPrice(
		db,
		{ productId: clinic.id, option: PURCHASE_OPTION.DESIGN, amountIdr: 500 },
		TEST_NOW,
	);
	await setPrice(
		db,
		{ productId: clinic.id, option: PURCHASE_OPTION.BUNDLE, amountIdr: 3_000 },
		TEST_NOW,
	);
};

describe("product catalog", (): void => {
	let db: TMarketplaceDatabase;

	beforeEach(async (): Promise<void> => {
		db = await openMarketplaceTestDatabase();
		await seed(db);
	});

	it("lists only published products and prices from the cheapest purchasable option", async (): Promise<void> => {
		const page = await listProducts(db, {});
		expect(page.total).toBe(2);
		expect(slugs(page.items)).toEqual(["shop", "clinic"]);
		expect(page.items[0]?.fromPriceIdr).toBe(2_000);
		expect(page.items[0]?.prices).toHaveLength(2);
	});

	it("filters by category group, source, option and price, and searches tags", async (): Promise<void> => {
		const byFilter = async (
			filter: (typeof CATALOG_FILTER)[keyof typeof CATALOG_FILTER],
		): Promise<readonly string[]> =>
			slugs((await listProducts(db, { filters: [filter] })).items);
		expect(await byFilter(CATALOG_FILTER.COMPANY_PROFILE)).toEqual(["clinic"]);
		expect(await byFilter(CATALOG_FILTER.TEMPLATE)).toEqual(["clinic"]);
		expect(await byFilter(CATALOG_FILTER.DESIGN_ONLY)).toEqual(["clinic"]);
		expect(await byFilter(CATALOG_FILTER.SOURCE_ONLY)).toEqual(["shop"]);
		expect(await byFilter(CATALOG_FILTER.BUNDLE)).toEqual(["clinic"]);
		expect(
			slugs((await listProducts(db, { maxPriceIdr: 1_000 })).items),
		).toEqual(["clinic"]);
		expect(slugs((await listProducts(db, { query: "BATIK" })).items)).toEqual([
			"shop",
		]);
		expect(slugs((await listProducts(db, { query: "100%" })).items)).toEqual(
			[],
		);
	});

	it("sorts by price and newest and pages results", async (): Promise<void> => {
		expect(
			slugs((await listProducts(db, { sort: CATALOG_SORT.PRICE_ASC })).items),
		).toEqual(["clinic", "shop"]);
		expect(
			slugs((await listProducts(db, { sort: CATALOG_SORT.NEWEST })).items),
		).toEqual(["clinic", "shop"]);
		const second = await listProducts(db, { pageSize: 1, page: 2 });
		expect(slugs(second.items)).toEqual(["clinic"]);
		expect(second.pageCount).toBe(2);
	});

	it("keeps existing prices when seeding again and stamps the first publish", async (): Promise<void> => {
		const shop = await getProductListing(db, "shop");
		expect(
			await insertPriceIfMissing(
				db,
				{
					productId: shop?.id ?? "",
					option: PURCHASE_OPTION.DESIGN,
					amountIdr: 1,
				},
				TEST_NOW,
			),
		).toBe(false);
		const draft = await getProductBySlug(db, "draft");
		expect(draft?.publishedAt).toBeNull();
		const published = await updateProduct(
			db,
			draft?.id ?? "",
			{ status: PRODUCT_STATUS.PUBLISHED },
			TEST_NOW + 5,
		);
		expect(published.publishedAt).toBe(TEST_NOW + 5);
		await archiveProduct(db, published.id, TEST_NOW + 6);
		expect(
			A.map(await listPublishedProductSlugs(db), (entry): string => entry.slug),
		).toEqual(["clinic", "shop"]);
	});

	it("rejects a duplicate slug and suggests related products", async (): Promise<void> => {
		await expect(
			createProduct(
				db,
				{
					slug: "shop",
					name: "Again",
					categorySlug: CATEGORY_SLUG.ECOMMERCE,
					source: PRODUCT_SOURCE.EXISTING,
				},
				TEST_NOW,
			),
		).rejects.toThrow();
		const shop = await getProductBySlug(db, "shop");
		expect(
			shop &&
				A.map(
					await listRelatedProducts(db, shop, 3),
					(item): string => item.slug,
				),
		).toEqual(["clinic"]);
	});
});
