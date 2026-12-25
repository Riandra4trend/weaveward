import type { TMarketplaceDatabase } from "../database/types";
import {
	STORAGE_SQL,
	storageTotalRowSchema,
	storageUsageRowSchema,
	type TStorageUsage,
} from "./quota";

export const readStorageUsage = async (
	db: TMarketplaceDatabase,
	key: string,
): Promise<TStorageUsage> =>
	storageUsageRowSchema.parse(
		await db.prepare(STORAGE_SQL.USAGE).bind(key).first(),
	);

export const readStoredBytes = async (
	db: TMarketplaceDatabase,
): Promise<number> =>
	storageTotalRowSchema.parse(await db.prepare(STORAGE_SQL.TOTAL).first());

export const recordStoredObject = async (
	db: TMarketplaceDatabase,
	key: string,
	size: number,
	now: number,
): Promise<void> => {
	await db.prepare(STORAGE_SQL.RECORD).bind(key, size, now).run();
};

export const removeStoredObject = async (
	db: TMarketplaceDatabase,
	key: string,
): Promise<void> => {
	await db.prepare(STORAGE_SQL.REMOVE).bind(key).run();
};
