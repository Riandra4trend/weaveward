import { A } from "@mobily/ts-belt";
import type { TMarketplaceDatabase } from "../database/types";
import {
	catalogQuerySchema,
	type TCatalogPage,
	type TCatalogQueryInput,
	type TMarketplacePrice,
	type TMarketplaceProductListing,
} from "../schema/product";
import { catalogOrder, catalogWhere, PRICED_PRODUCTS } from "./catalog-sql";
import { listPricesForProducts } from "./prices";
import { type TProductRow, toProduct } from "./product-row";
import { pageCount, pageOffset, type TCountRow } from "./shared";

type TListingRow = TProductRow & { from_price_idr: number | null };

export const withPrices = (
	row: TListingRow,
	prices: readonly TMarketplacePrice[],
): TMarketplaceProductListing => ({
	...toProduct(row),
	fromPriceIdr: row.from_price_idr,
	prices: [
		...A.filter(
			prices,
			(price: TMarketplacePrice): boolean => price.productId === row.id,
		),
	],
});

export const listProducts = async (
	db: TMarketplaceDatabase,
	input: TCatalogQueryInput,
): Promise<TCatalogPage> => {
	const query = catalogQuerySchema.parse(input);
	const where = catalogWhere(query);
	const count = await db
		.prepare(
			`${PRICED_PRODUCTS.sql} SELECT COUNT(*) AS total FROM priced WHERE ${where.sql}`,
		)
		.bind(...PRICED_PRODUCTS.values, ...where.values)
		.first<TCountRow>();
	const rows = await db
		.prepare(
			`${PRICED_PRODUCTS.sql} SELECT * FROM priced WHERE ${where.sql} ORDER BY ${catalogOrder(query.sort)} LIMIT ? OFFSET ?`,
		)
		.bind(
			...PRICED_PRODUCTS.values,
			...where.values,
			query.pageSize,
			pageOffset(query.page, query.pageSize),
		)
		.all<TListingRow>();
	const prices = await listPricesForProducts(
		db,
		A.map(rows.results, (row: TListingRow): string => row.id),
	);
	const total = count?.total ?? 0;
	return {
		items: [
			...A.map(
				rows.results,
				(row: TListingRow): TMarketplaceProductListing =>
					withPrices(row, prices),
			),
		],
		total,
		page: query.page,
		pageSize: query.pageSize,
		pageCount: pageCount(total, query.pageSize),
	};
};

export const getProductListing = async (
	db: TMarketplaceDatabase,
	slug: string,
): Promise<TMarketplaceProductListing | null> => {
	const row = await db
		.prepare(`${PRICED_PRODUCTS.sql} SELECT * FROM priced WHERE slug = ?`)
		.bind(...PRICED_PRODUCTS.values, slug)
		.first<TListingRow>();
	if (!row) {
		return null;
	}
	return withPrices(row, await listPricesForProducts(db, [row.id]));
};
