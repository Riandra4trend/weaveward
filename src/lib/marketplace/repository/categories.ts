import { A } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import type { TProductStatus } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceConflict, marketplaceNotFound } from "../errors";
import {
	categoryInputSchema,
	categoryUpdateSchema,
	type TCategoryInputValues,
	type TCategoryUpdate,
	type TMarketplaceCategory,
	type TMarketplaceCategoryCount,
} from "../schema/commerce";
import {
	changedRows,
	isUniqueViolation,
	placeholders,
	type TCountRow,
} from "./shared";

type TCategoryRow = {
	slug: string;
	name: string;
	description: string;
	sort_order: number;
	created_at: number;
	updated_at: number;
};

type TCategoryCountRow = TCategoryRow & { product_count: number };

const SQL = {
	ALL: "SELECT * FROM mp_categories ORDER BY sort_order, slug",
	WITH_COUNTS: (statusCount: number): string =>
		`SELECT c.*, COUNT(p.id) AS product_count FROM mp_categories c LEFT JOIN mp_products p ON p.category_slug = c.slug AND p.status IN (${placeholders(statusCount)}) GROUP BY c.slug ORDER BY c.sort_order, c.slug`,
	BY_SLUG: "SELECT * FROM mp_categories WHERE slug = ?",
	INSERT:
		"INSERT INTO mp_categories (slug, name, description, sort_order, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)",
	UPDATE:
		"UPDATE mp_categories SET name = COALESCE(?, name), description = COALESCE(?, description), sort_order = COALESCE(?, sort_order), updated_at = ? WHERE slug = ?",
	PRODUCT_COUNT:
		"SELECT COUNT(*) AS total FROM mp_products WHERE category_slug = ?",
	DELETE: "DELETE FROM mp_categories WHERE slug = ?",
} as const;

const toCategory = (row: TCategoryRow): TMarketplaceCategory => ({
	slug: row.slug,
	name: row.name,
	description: row.description,
	sortOrder: row.sort_order,
	createdAt: row.created_at,
	updatedAt: row.updated_at,
});

const toCategoryCount = (
	row: TCategoryCountRow,
): TMarketplaceCategoryCount => ({
	...toCategory(row),
	productCount: row.product_count,
});

const rethrowConflict = (error: unknown): never => {
	if (isUniqueViolation(error)) {
		throw marketplaceConflict(MARKETPLACE_MESSAGE.ERROR.CATEGORY_SLUG_IN_USE);
	}
	throw error;
};

export const listCategories = async (
	db: TMarketplaceDatabase,
): Promise<TMarketplaceCategory[]> => {
	const rows = await db.prepare(SQL.ALL).all<TCategoryRow>();
	return [...A.map(rows.results, toCategory)];
};

export const listCategoriesWithCounts = async (
	db: TMarketplaceDatabase,
	statuses: readonly TProductStatus[],
): Promise<TMarketplaceCategoryCount[]> => {
	const rows = await db
		.prepare(SQL.WITH_COUNTS(A.length(statuses)))
		.bind(...statuses)
		.all<TCategoryCountRow>();
	return [...A.map(rows.results, toCategoryCount)];
};

export const getCategory = async (
	db: TMarketplaceDatabase,
	slug: string,
): Promise<TMarketplaceCategory | null> => {
	const row = await db.prepare(SQL.BY_SLUG).bind(slug).first<TCategoryRow>();
	return row ? toCategory(row) : null;
};

const requireCategory = async (
	db: TMarketplaceDatabase,
	slug: string,
): Promise<TMarketplaceCategory> => {
	const category = await getCategory(db, slug);
	if (!category) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.CATEGORY_NOT_FOUND);
	}
	return category;
};

export const createCategory = async (
	db: TMarketplaceDatabase,
	values: TCategoryInputValues,
	now: number,
): Promise<TMarketplaceCategory> => {
	const input = categoryInputSchema.parse(values);
	await db
		.prepare(SQL.INSERT)
		.bind(input.slug, input.name, input.description, input.sortOrder, now, now)
		.run()
		.catch(rethrowConflict);
	return requireCategory(db, input.slug);
};

export const updateCategory = async (
	db: TMarketplaceDatabase,
	slug: string,
	values: TCategoryUpdate,
	now: number,
): Promise<TMarketplaceCategory> => {
	const input = categoryUpdateSchema.parse(values);
	const result = await db
		.prepare(SQL.UPDATE)
		.bind(
			input.name ?? null,
			input.description ?? null,
			input.sortOrder ?? null,
			now,
			slug,
		)
		.run();
	if (changedRows(result) === 0) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.CATEGORY_NOT_FOUND);
	}
	return requireCategory(db, slug);
};

export const deleteCategory = async (
	db: TMarketplaceDatabase,
	slug: string,
): Promise<void> => {
	const count = await db
		.prepare(SQL.PRODUCT_COUNT)
		.bind(slug)
		.first<TCountRow>();
	if ((count?.total ?? 0) > 0) {
		throw marketplaceConflict(MARKETPLACE_MESSAGE.ERROR.CATEGORY_IN_USE);
	}
	const result = await db.prepare(SQL.DELETE).bind(slug).run();
	if (changedRows(result) === 0) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.CATEGORY_NOT_FOUND);
	}
};
