import { A } from "@mobily/ts-belt";
import type { TPurchaseOption } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import {
	priceInputSchema,
	type TMarketplacePrice,
	type TPriceInput,
} from "../schema/product";
import { changedRows, newId, placeholders } from "./shared";

type TPriceRow = {
	id: string;
	product_id: string;
	option: TPurchaseOption;
	amount_idr: number;
	updated_at: number;
};

const SQL = {
	BY_PRODUCT:
		"SELECT id, product_id, option, amount_idr, updated_at FROM mp_prices WHERE product_id = ? ORDER BY amount_idr",
	BY_PRODUCTS: (count: number): string =>
		`SELECT id, product_id, option, amount_idr, updated_at FROM mp_prices WHERE product_id IN (${placeholders(count)}) ORDER BY amount_idr`,
	UPSERT:
		"INSERT INTO mp_prices (id, product_id, option, amount_idr, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (product_id, option) DO UPDATE SET amount_idr = excluded.amount_idr, updated_at = excluded.updated_at",
	INSERT_MISSING:
		"INSERT OR IGNORE INTO mp_prices (id, product_id, option, amount_idr, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)",
	DELETE: "DELETE FROM mp_prices WHERE product_id = ? AND option = ?",
} as const;

const toPrice = (row: TPriceRow): TMarketplacePrice => ({
	id: row.id,
	productId: row.product_id,
	option: row.option,
	amountIdr: row.amount_idr,
	updatedAt: row.updated_at,
});

export const listPrices = async (
	db: TMarketplaceDatabase,
	productId: string,
): Promise<TMarketplacePrice[]> => {
	const rows = await db
		.prepare(SQL.BY_PRODUCT)
		.bind(productId)
		.all<TPriceRow>();
	return [...A.map(rows.results, toPrice)];
};

export const listPricesForProducts = async (
	db: TMarketplaceDatabase,
	productIds: readonly string[],
): Promise<TMarketplacePrice[]> => {
	if (A.isEmpty(productIds)) {
		return [];
	}
	const rows = await db
		.prepare(SQL.BY_PRODUCTS(A.length(productIds)))
		.bind(...productIds)
		.all<TPriceRow>();
	return [...A.map(rows.results, toPrice)];
};

const writePrice = async (
	db: TMarketplaceDatabase,
	sql: string,
	values: TPriceInput,
	now: number,
): Promise<boolean> => {
	const input = priceInputSchema.parse(values);
	const result = await db
		.prepare(sql)
		.bind(newId(), input.productId, input.option, input.amountIdr, now, now)
		.run();
	return changedRows(result) > 0;
};

export const setPrice = async (
	db: TMarketplaceDatabase,
	values: TPriceInput,
	now: number,
): Promise<void> => {
	await writePrice(db, SQL.UPSERT, values, now);
};

export const insertPriceIfMissing = (
	db: TMarketplaceDatabase,
	values: TPriceInput,
	now: number,
): Promise<boolean> => writePrice(db, SQL.INSERT_MISSING, values, now);

export const deletePrice = async (
	db: TMarketplaceDatabase,
	productId: string,
	option: TPurchaseOption,
): Promise<void> => {
	await db.prepare(SQL.DELETE).bind(productId, option).run();
};
