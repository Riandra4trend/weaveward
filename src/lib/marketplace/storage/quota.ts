import { z } from "zod";
import { MARKETPLACE_STORAGE_CAP } from "../constants/runtime";

export type TStorageUsage = {
	totalBytes: number;
	existingBytes: number;
};

const STORAGE_TABLE = "mp_storage_objects";
const PLACEHOLDER = "?";
const GIGABYTE_DECIMALS = 1;

export const storageUsageSql = (keyExpression: string): string =>
	`SELECT COALESCE(SUM(size), 0) AS total_bytes, COALESCE(SUM(CASE WHEN key = ${keyExpression} THEN size ELSE 0 END), 0) AS existing_bytes FROM ${STORAGE_TABLE}`;

export const storageRecordSql = (
	keyExpression: string,
	sizeExpression: string,
	createdAtExpression: string,
): string =>
	`INSERT INTO ${STORAGE_TABLE} (key, size, created_at) VALUES (${keyExpression}, ${sizeExpression}, ${createdAtExpression}) ON CONFLICT (key) DO UPDATE SET size = excluded.size, created_at = excluded.created_at`;

export const storageRemoveSql = (keyExpression: string): string =>
	`DELETE FROM ${STORAGE_TABLE} WHERE key = ${keyExpression}`;

export const STORAGE_SQL = {
	USAGE: storageUsageSql(PLACEHOLDER),
	RECORD: storageRecordSql(PLACEHOLDER, PLACEHOLDER, PLACEHOLDER),
	REMOVE: storageRemoveSql(PLACEHOLDER),
	TOTAL: `SELECT COALESCE(SUM(size), 0) AS total_bytes FROM ${STORAGE_TABLE}`,
} as const;

const byteCount = z.coerce.number().int().nonnegative();

export const storageUsageRowSchema = z
	.object({ total_bytes: byteCount, existing_bytes: byteCount })
	.transform(
		(row): TStorageUsage => ({
			totalBytes: row.total_bytes,
			existingBytes: row.existing_bytes,
		}),
	);

export const storageTotalRowSchema = z
	.object({ total_bytes: byteCount })
	.transform((row): number => row.total_bytes);

export const projectedStorageBytes = (
	usage: TStorageUsage,
	incomingBytes: number,
): number => usage.totalBytes - usage.existingBytes + incomingBytes;

export const fitsStorageCap = (
	projectedBytes: number,
	capBytes: number = MARKETPLACE_STORAGE_CAP.BYTES,
): boolean => projectedBytes <= capBytes;

export const storageGigabytes = (bytes: number): number =>
	Number(
		(bytes / MARKETPLACE_STORAGE_CAP.BYTES_PER_GIGABYTE).toFixed(
			GIGABYTE_DECIMALS,
		),
	);
