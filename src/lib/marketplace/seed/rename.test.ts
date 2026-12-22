import type { DatabaseSync } from "node:sqlite";
import { describe, expect, it } from "vitest";
import { CATEGORY_SLUG } from "../constants";
import { openMemorySqlite } from "../database/local";
import { TEST_NOW } from "../test-database";
import { productRenameSql, type TProductRename } from "./rename";

type TProductRow = { id: string; slug: string; name: string; study: string };
type TCountRow = { total: number };

const RENAMES: readonly TProductRename[] = [
	{ from: "old-shop", to: "new-shop", name: "New Shop" },
	{ from: "old-template", to: "new-template", name: "New Template" },
];

const product = (
	database: DatabaseSync,
	id: string,
	slug: string,
	study: string | null,
): void => {
	database
		.prepare(
			"INSERT INTO mp_products (id, slug, name, category_slug, source, study_slug, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
		)
		.run(
			id,
			slug,
			slug,
			CATEGORY_SLUG.ECOMMERCE,
			study ? "existing" : "template",
			study,
			TEST_NOW,
			TEST_NOW,
		);
	database
		.prepare(
			"INSERT INTO mp_prices (id, product_id, option, amount_idr, created_at, updated_at) VALUES (?, ?, 'source', 1000, ?, ?)",
		)
		.run(`${id}-price`, id, TEST_NOW, TEST_NOW);
};

const sell = (database: DatabaseSync, productId: string): void => {
	database.exec(
		`INSERT INTO mp_orders (id, order_number, email, status, subtotal_idr, total_idr, created_at, updated_at) VALUES ('order', 'WW-1', 'buyer@example.com', 'paid', 1000, 1000, ${TEST_NOW}, ${TEST_NOW});
		INSERT INTO mp_order_items (id, order_id, product_id, product_slug, product_name, option, license_tier, license_name, multiplier_bp, base_price_idr, unit_price_idr, line_total_idr, created_at) VALUES ('item', 'order', '${productId}', 'old-shop', 'Old Shop', 'source', 'personal', 'Personal', 10000, 1000, 1000, 1000, ${TEST_NOW});
		INSERT INTO mp_entitlements (id, email, order_item_id, product_id, kind, status, created_at, updated_at) VALUES ('grant', 'buyer@example.com', 'item', '${productId}', 'source', 'granted', ${TEST_NOW}, ${TEST_NOW});`,
	);
};

const products = (database: DatabaseSync): TProductRow[] =>
	database
		.prepare(
			"SELECT id, slug, name, study_slug AS study FROM mp_products ORDER BY id",
		)
		.all() as TProductRow[];

const count = (database: DatabaseSync, sql: string): number =>
	(database.prepare(sql).get() as TCountRow).total;

describe("productRenameSql", (): void => {
	it("renames products in place, keeping ids, prices, orders and entitlements", async (): Promise<void> => {
		const database = await openMemorySqlite(process.cwd(), TEST_NOW);
		product(database, "sold", "old-shop", "old-shop");
		product(database, "reseeded", "new-shop", "new-shop");
		product(database, "template", "old-template", null);
		sell(database, "sold");

		database.exec(productRenameSql(RENAMES, TEST_NOW + 1));
		database.exec(productRenameSql(RENAMES, TEST_NOW + 2));

		expect(products(database)).toEqual([
			{ id: "sold", slug: "new-shop", name: "New Shop", study: "new-shop" },
			{
				id: "template",
				slug: "new-template",
				name: "New Template",
				study: null,
			},
		]);
		expect(count(database, "SELECT COUNT(*) AS total FROM mp_prices")).toBe(2);
		expect(
			count(
				database,
				"SELECT COUNT(*) AS total FROM mp_entitlements WHERE product_id = 'sold' AND status = 'granted'",
			),
		).toBe(1);
		expect(
			count(
				database,
				"SELECT COUNT(*) AS total FROM mp_order_items WHERE product_id = 'sold'",
			),
		).toBe(1);
		database.close();
	});

	it("refuses to drop a sold product that already uses the new slug", async (): Promise<void> => {
		const database = await openMemorySqlite(process.cwd(), TEST_NOW);
		product(database, "old", "old-shop", "old-shop");
		product(database, "sold", "new-shop", "new-shop");
		sell(database, "sold");

		expect((): void =>
			database.exec(productRenameSql(RENAMES, TEST_NOW + 1)),
		).toThrow(/UNIQUE/);
		expect(count(database, "SELECT COUNT(*) AS total FROM mp_products")).toBe(
			2,
		);
		database.close();
	});
});
