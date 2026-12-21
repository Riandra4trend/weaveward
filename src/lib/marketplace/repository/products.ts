import { A } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { PRODUCT_STATUS, type TProductStatus } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceConflict, marketplaceNotFound } from "../errors";
import {
	productInputSchema,
	type TMarketplaceProduct,
	type TProductInputValues,
	type TProductUpdate,
} from "../schema/product";
import {
	PRODUCT_WRITE_ASSIGNMENTS,
	PRODUCT_WRITE_COLUMN_COUNT,
	PRODUCT_WRITE_COLUMNS,
	productWriteValues,
	type TProductRow,
	toProduct,
	toProductInput,
} from "./product-row";
import { changedRows, isUniqueViolation, newId, placeholders } from "./shared";

export type TProductSlugEntry = {
	slug: string;
	updatedAt: number;
	thumbnail: string | null;
};

type TSlugRow = { slug: string; updated_at: number; thumbnail: string | null };

const SQL = {
	BY_ID: "SELECT * FROM mp_products WHERE id = ?",
	BY_SLUG: "SELECT * FROM mp_products WHERE slug = ?",
	INSERT: `INSERT INTO mp_products (id, ${PRODUCT_WRITE_COLUMNS}, popularity, created_at, updated_at, published_at) VALUES (?, ${placeholders(PRODUCT_WRITE_COLUMN_COUNT)}, 0, ?, ?, ?)`,
	UPDATE: `UPDATE mp_products SET ${PRODUCT_WRITE_ASSIGNMENTS}, updated_at = ?, published_at = CASE WHEN ? = ? AND published_at IS NULL THEN ? ELSE published_at END WHERE id = ?`,
	SET_STATUS:
		"UPDATE mp_products SET status = ?, updated_at = ?, published_at = CASE WHEN ? = ? AND published_at IS NULL THEN ? ELSE published_at END WHERE id = ?",
	POPULARITY: "UPDATE mp_products SET popularity = popularity + ? WHERE id = ?",
	SLUGS:
		"SELECT slug, updated_at, thumbnail FROM mp_products WHERE status = ? ORDER BY sort_order, slug",
	RELATED:
		"SELECT * FROM mp_products WHERE status = ? AND id <> ? ORDER BY CASE WHEN category_slug = ? THEN 0 ELSE 1 END, featured DESC, popularity DESC, sort_order, slug LIMIT ?",
} as const;

const publishedAtFor = (status: TProductStatus, now: number): number | null =>
	status === PRODUCT_STATUS.PUBLISHED ? now : null;

const rethrowConflict = (error: unknown): never => {
	if (isUniqueViolation(error)) {
		throw marketplaceConflict(MARKETPLACE_MESSAGE.ERROR.PRODUCT_SLUG_IN_USE);
	}
	throw error;
};

export const getProductById = async (
	db: TMarketplaceDatabase,
	id: string,
): Promise<TMarketplaceProduct | null> => {
	const row = await db.prepare(SQL.BY_ID).bind(id).first<TProductRow>();
	return row ? toProduct(row) : null;
};

export const getProductBySlug = async (
	db: TMarketplaceDatabase,
	slug: string,
): Promise<TMarketplaceProduct | null> => {
	const row = await db.prepare(SQL.BY_SLUG).bind(slug).first<TProductRow>();
	return row ? toProduct(row) : null;
};

export const getPublishedProductBySlug = async (
	db: TMarketplaceDatabase,
	slug: string,
): Promise<TMarketplaceProduct | null> => {
	const product = await getProductBySlug(db, slug);
	return product?.status === PRODUCT_STATUS.PUBLISHED ? product : null;
};

export const requireProduct = async (
	db: TMarketplaceDatabase,
	id: string,
): Promise<TMarketplaceProduct> => {
	const product = await getProductById(db, id);
	if (!product) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.PRODUCT_NOT_FOUND);
	}
	return product;
};

export const createProduct = async (
	db: TMarketplaceDatabase,
	values: TProductInputValues,
	now: number,
): Promise<TMarketplaceProduct> => {
	const input = productInputSchema.parse(values);
	const id = newId();
	await db
		.prepare(SQL.INSERT)
		.bind(
			id,
			...productWriteValues(input),
			now,
			now,
			publishedAtFor(input.status, now),
		)
		.run()
		.catch(rethrowConflict);
	return requireProduct(db, id);
};

export const updateProduct = async (
	db: TMarketplaceDatabase,
	id: string,
	update: TProductUpdate,
	now: number,
): Promise<TMarketplaceProduct> => {
	const current = await requireProduct(db, id);
	const input = productInputSchema.parse({
		...toProductInput(current),
		...update,
	});
	await db
		.prepare(SQL.UPDATE)
		.bind(
			...productWriteValues(input),
			now,
			input.status,
			PRODUCT_STATUS.PUBLISHED,
			now,
			id,
		)
		.run()
		.catch(rethrowConflict);
	return requireProduct(db, id);
};

export const setProductStatus = async (
	db: TMarketplaceDatabase,
	id: string,
	status: TProductStatus,
	now: number,
): Promise<TMarketplaceProduct> => {
	const result = await db
		.prepare(SQL.SET_STATUS)
		.bind(status, now, status, PRODUCT_STATUS.PUBLISHED, now, id)
		.run();
	if (changedRows(result) === 0) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.PRODUCT_NOT_FOUND);
	}
	return requireProduct(db, id);
};

export const archiveProduct = (
	db: TMarketplaceDatabase,
	id: string,
	now: number,
): Promise<TMarketplaceProduct> =>
	setProductStatus(db, id, PRODUCT_STATUS.ARCHIVED, now);

export const incrementProductPopularity = async (
	db: TMarketplaceDatabase,
	id: string,
	amount: number,
): Promise<void> => {
	await db.prepare(SQL.POPULARITY).bind(amount, id).run();
};

export const listPublishedProductSlugs = async (
	db: TMarketplaceDatabase,
): Promise<TProductSlugEntry[]> => {
	const rows = await db
		.prepare(SQL.SLUGS)
		.bind(PRODUCT_STATUS.PUBLISHED)
		.all<TSlugRow>();
	return [
		...A.map(
			rows.results,
			(row: TSlugRow): TProductSlugEntry => ({
				slug: row.slug,
				updatedAt: row.updated_at,
				thumbnail: row.thumbnail,
			}),
		),
	];
};

export const listRelatedProducts = async (
	db: TMarketplaceDatabase,
	product: TMarketplaceProduct,
	limit: number,
): Promise<TMarketplaceProduct[]> => {
	const rows = await db
		.prepare(SQL.RELATED)
		.bind(PRODUCT_STATUS.PUBLISHED, product.id, product.categorySlug, limit)
		.all<TProductRow>();
	return [...A.map(rows.results, toProduct)];
};
