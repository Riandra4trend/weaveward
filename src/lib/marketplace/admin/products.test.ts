import { describe, expect, it } from "vitest";
import { HTTP_STATUS } from "@/shared/http";
import {
	ASSET_STATUS,
	CATEGORY_SLUG,
	PRODUCT_SOURCE,
	PRODUCT_STATUS,
} from "../constants";
import { getProductById, updateProduct } from "../repository/products";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import type { TAdminProductInputValues } from "./product-schema";
import { adminProductInputSchema } from "./product-schema";
import { listAdminProducts, saveAdminProduct } from "./products";

const INPUT: TAdminProductInputValues = {
	slug: "guarded-shop",
	name: "Guarded shop",
	categorySlug: CATEGORY_SLUG.ECOMMERCE,
	source: PRODUCT_SOURCE.TEMPLATE,
	figmaStatus: ASSET_STATUS.AVAILABLE,
	prices: { design: 449_000, source: null, bundle: null },
};

describe("admin product save", (): void => {
	it("refuses to publish until a priced option has its file", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const draft = await saveAdminProduct(
			db,
			null,
			adminProductInputSchema.parse(INPUT),
			TEST_NOW,
		);
		expect(draft.product.status).toBe(PRODUCT_STATUS.DRAFT);
		expect(draft.publishable).toBe(false);
		expect(draft.prices).toHaveLength(1);
		const publish = adminProductInputSchema.parse({
			...INPUT,
			status: PRODUCT_STATUS.PUBLISHED,
		});
		await expect(
			saveAdminProduct(db, draft.product.id, publish, TEST_NOW),
		).rejects.toMatchObject({
			status: HTTP_STATUS.BAD_REQUEST,
			fields: { status: expect.any(String) },
		});
		expect((await getProductById(db, draft.product.id))?.status).toBe(
			PRODUCT_STATUS.DRAFT,
		);
		await updateProduct(
			db,
			draft.product.id,
			{
				designObjectKey: "products/guarded-shop/design-1.fig",
				designFileSize: 10,
			},
			TEST_NOW,
		);
		const published = await saveAdminProduct(
			db,
			draft.product.id,
			publish,
			TEST_NOW + 1,
		);
		expect(published.product.status).toBe(PRODUCT_STATUS.PUBLISHED);
		expect(published.product.publishedAt).toBe(TEST_NOW + 1);
		expect(published.product.designObjectKey).toBe(
			"products/guarded-shop/design-1.fig",
		);
		const unpriced = adminProductInputSchema.parse({
			...INPUT,
			status: PRODUCT_STATUS.PUBLISHED,
			prices: { design: null, source: null, bundle: null },
		});
		await expect(
			saveAdminProduct(db, draft.product.id, unpriced, TEST_NOW),
		).rejects.toMatchObject({ status: HTTP_STATUS.BAD_REQUEST });
		const page = await listAdminProducts(db, {
			search: "guarded",
			status: PRODUCT_STATUS.PUBLISHED,
		});
		expect(page.items[0]?.slug).toBe("guarded-shop");
	});
});
