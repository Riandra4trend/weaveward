import type { TMarketplaceRateBucket } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { changedRows, newId } from "./shared";

export type TRateLimit = { MAX: number; WINDOW_MS: number };

const SQL = {
	RESERVE:
		"INSERT INTO mp_rate_limits (id, bucket, created_at) SELECT ?, ?, ? WHERE (SELECT COUNT(*) FROM mp_rate_limits WHERE bucket = ? AND created_at > ?) < ?",
	PRUNE: "DELETE FROM mp_rate_limits WHERE created_at < ?",
} as const;

export const rateLimitBucket = (
	bucket: TMarketplaceRateBucket,
	subject: string,
): string => `${bucket}:${subject}`;

export const reserveRateLimit = async (
	db: TMarketplaceDatabase,
	bucket: string,
	limit: TRateLimit,
	now: number,
): Promise<boolean> => {
	const result = await db
		.prepare(SQL.RESERVE)
		.bind(newId(), bucket, now, bucket, now - limit.WINDOW_MS, limit.MAX)
		.run();
	return changedRows(result) > 0;
};

export const pruneRateLimits = async (
	db: TMarketplaceDatabase,
	before: number,
): Promise<number> => {
	const result = await db.prepare(SQL.PRUNE).bind(before).run();
	return changedRows(result);
};
