import { A, O } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	CATEGORY_SLUG,
	PRODUCT_SOURCE,
	PRODUCT_STATUS,
	type TProductStatus,
} from "../constants";
import type { TMarketplaceCategoryCount } from "../schema/commerce";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import {
	createCategory,
	deleteCategory,
	getCategory,
	listCategories,
	listCategoriesWithCounts,
	updateCategory,
} from "./categories";
import { createProduct } from "./products";

const NEW_SLUG = "portfolio";

describe("categories repository", (): void => {
	it("lists the seeded categories", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const categories = await listCategories(db);
		expect(categories).toHaveLength(7);
		expect(categories[0]?.slug).toBe(CATEGORY_SLUG.ECOMMERCE);
	});

	it("creates, updates and rejects duplicate slugs", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const created = await createCategory(
			db,
			{ slug: NEW_SLUG, name: "Portfolio" },
			TEST_NOW,
		);
		expect(created).toMatchObject({ description: "", sortOrder: 0 });
		await expect(
			createCategory(db, { slug: NEW_SLUG, name: "Again" }, TEST_NOW),
		).rejects.toThrow(MARKETPLACE_MESSAGE.ERROR.CATEGORY_SLUG_IN_USE);
		const updated = await updateCategory(
			db,
			NEW_SLUG,
			{ description: "Personal sites" },
			TEST_NOW + 1,
		);
		expect(updated).toMatchObject({
			name: "Portfolio",
			description: "Personal sites",
			sortOrder: 0,
			updatedAt: TEST_NOW + 1,
		});
		await expect(
			updateCategory(db, "missing", { name: "Missing" }, TEST_NOW),
		).rejects.toThrow(MARKETPLACE_MESSAGE.ERROR.CATEGORY_NOT_FOUND);
	});

	it("counts products with the requested statuses", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		await createProduct(
			db,
			{
				slug: "shop",
				name: "Shop",
				categorySlug: CATEGORY_SLUG.ECOMMERCE,
				source: PRODUCT_SOURCE.EXISTING,
			},
			TEST_NOW,
		);
		const countFor = async (
			statuses: readonly TProductStatus[],
		): Promise<number> => {
			const counts = await listCategoriesWithCounts(db, statuses);
			return O.mapWithDefault(
				A.find(
					counts,
					(entry: TMarketplaceCategoryCount): boolean =>
						entry.slug === CATEGORY_SLUG.ECOMMERCE,
				),
				-1,
				(entry: TMarketplaceCategoryCount): number => entry.productCount,
			);
		};
		expect(await countFor([PRODUCT_STATUS.DRAFT])).toBe(1);
		expect(await countFor([PRODUCT_STATUS.PUBLISHED])).toBe(0);
	});

	it("guards category deletion", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		await createProduct(
			db,
			{
				slug: "shop",
				name: "Shop",
				categorySlug: CATEGORY_SLUG.ECOMMERCE,
				source: PRODUCT_SOURCE.EXISTING,
			},
			TEST_NOW,
		);
		await expect(deleteCategory(db, CATEGORY_SLUG.ECOMMERCE)).rejects.toThrow(
			MARKETPLACE_MESSAGE.ERROR.CATEGORY_IN_USE,
		);
		await expect(deleteCategory(db, "missing")).rejects.toThrow(
			MARKETPLACE_MESSAGE.ERROR.CATEGORY_NOT_FOUND,
		);
		await deleteCategory(db, CATEGORY_SLUG.BOOKING);
		expect(await getCategory(db, CATEGORY_SLUG.BOOKING)).toBeNull();
	});
});
