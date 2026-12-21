import { A } from "@mobily/ts-belt";
import { CATEGORY_SLUG, PRODUCT_SOURCE, PURCHASE_OPTION } from "../constants";
import type {
	TMarketplaceDatabase,
	TMarketplaceStatement,
} from "../database/types";
import { TEST_NOW } from "../test-database";
import { createProduct } from "./products";
import { newId } from "./shared";

export type TFulfilmentFixture = {
	productId: string;
	orderId: string;
	orderItemIds: string[];
};

const SQL = {
	CUSTOMER:
		"INSERT INTO mp_customers (id, email, name, password_hash, created_at, updated_at) VALUES (?, ?, '', 'hash', ?, ?)",
	ORDER:
		"INSERT INTO mp_orders (id, order_number, customer_id, email, subtotal_idr, total_idr, created_at, updated_at) VALUES (?, ?, ?, ?, 0, 0, ?, ?)",
	ORDER_ITEM:
		"INSERT INTO mp_order_items (id, order_id, product_id, product_slug, product_name, option, license_tier, license_name, multiplier_bp, base_price_idr, unit_price_idr, line_total_idr, created_at) VALUES (?, ?, ?, 'slug', 'Name', ?, 'personal', 'Personal', 10000, 0, 0, 0, ?)",
} as const;

export const insertCustomer = async (
	db: TMarketplaceDatabase,
	email: string,
): Promise<string> => {
	const id = newId();
	await db.prepare(SQL.CUSTOMER).bind(id, email, TEST_NOW, TEST_NOW).run();
	return id;
};

export const insertProduct = async (
	db: TMarketplaceDatabase,
	slug: string,
): Promise<string> => {
	const product = await createProduct(
		db,
		{
			slug,
			name: slug,
			categorySlug: CATEGORY_SLUG.ECOMMERCE,
			source: PRODUCT_SOURCE.EXISTING,
		},
		TEST_NOW,
	);
	return product.id;
};

export const insertOrder = async (
	db: TMarketplaceDatabase,
	productId: string,
	email: string,
	customerId: string | null,
	itemCount: number,
): Promise<TFulfilmentFixture> => {
	const orderId = newId();
	await db
		.prepare(SQL.ORDER)
		.bind(orderId, orderId, customerId, email, TEST_NOW, TEST_NOW)
		.run();
	const orderItemIds = [...A.makeWithIndex(itemCount, (): string => newId())];
	await db.batch([
		...A.map(
			orderItemIds,
			(itemId: string): TMarketplaceStatement =>
				db
					.prepare(SQL.ORDER_ITEM)
					.bind(itemId, orderId, productId, PURCHASE_OPTION.BUNDLE, TEST_NOW),
		),
	]);
	return { productId, orderId, orderItemIds };
};
