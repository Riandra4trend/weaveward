import { A } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceConflict } from "../errors";
import {
	releaseInputSchema,
	type TMarketplaceRelease,
	type TReleaseInputValues,
} from "../schema/fulfilment";
import { isUniqueViolation, newId, placeholders } from "./shared";

type TReleaseRow = {
	id: string;
	product_id: string;
	version: string;
	notes: string;
	released_at: number;
	created_at: number;
};

const SQL = {
	INSERT:
		"INSERT INTO mp_product_releases (id, product_id, version, notes, released_at, created_at) VALUES (?, ?, ?, ?, ?, ?)",
	BY_PRODUCT:
		"SELECT * FROM mp_product_releases WHERE product_id = ? ORDER BY released_at DESC, created_at DESC",
	BY_PRODUCTS: (count: number): string =>
		`SELECT * FROM mp_product_releases WHERE product_id IN (${placeholders(count)}) AND (? IS NULL OR released_at >= ?) ORDER BY released_at DESC, created_at DESC`,
	DELETE: "DELETE FROM mp_product_releases WHERE id = ?",
} as const;

const toRelease = (row: TReleaseRow): TMarketplaceRelease => ({
	id: row.id,
	productId: row.product_id,
	version: row.version,
	notes: row.notes,
	releasedAt: row.released_at,
	createdAt: row.created_at,
});

const rethrowConflict = (error: unknown): never => {
	if (isUniqueViolation(error)) {
		throw marketplaceConflict(MARKETPLACE_MESSAGE.ERROR.RELEASE_VERSION_IN_USE);
	}
	throw error;
};

export const createRelease = async (
	db: TMarketplaceDatabase,
	values: TReleaseInputValues,
	now: number,
): Promise<TMarketplaceRelease> => {
	const input = releaseInputSchema.parse(values);
	const release: TMarketplaceRelease = {
		id: newId(),
		...input,
		createdAt: now,
	};
	await db
		.prepare(SQL.INSERT)
		.bind(
			release.id,
			release.productId,
			release.version,
			release.notes,
			release.releasedAt,
			release.createdAt,
		)
		.run()
		.catch(rethrowConflict);
	return release;
};

export const listReleases = async (
	db: TMarketplaceDatabase,
	productId: string,
): Promise<TMarketplaceRelease[]> => {
	const rows = await db
		.prepare(SQL.BY_PRODUCT)
		.bind(productId)
		.all<TReleaseRow>();
	return [...A.map(rows.results, toRelease)];
};

export const listReleasesForProducts = async (
	db: TMarketplaceDatabase,
	productIds: readonly string[],
	since: number | null,
): Promise<TMarketplaceRelease[]> => {
	if (A.isEmpty(productIds)) {
		return [];
	}
	const rows = await db
		.prepare(SQL.BY_PRODUCTS(A.length(productIds)))
		.bind(...productIds, since, since)
		.all<TReleaseRow>();
	return [...A.map(rows.results, toRelease)];
};

export const deleteRelease = async (
	db: TMarketplaceDatabase,
	id: string,
): Promise<void> => {
	await db.prepare(SQL.DELETE).bind(id).run();
};
