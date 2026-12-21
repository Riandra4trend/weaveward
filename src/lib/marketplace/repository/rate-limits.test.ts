import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { MARKETPLACE_RATE_BUCKET, MARKETPLACE_RATE_LIMIT } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import {
	pruneRateLimits,
	rateLimitBucket,
	reserveRateLimit,
	type TRateLimit,
} from "./rate-limits";

const LIMIT: TRateLimit = MARKETPLACE_RATE_LIMIT.LOGIN;
const BUCKET = rateLimitBucket(MARKETPLACE_RATE_BUCKET.LOGIN, "192.0.2.1");

const reserveMany = async (
	db: TMarketplaceDatabase,
	count: number,
	now: number,
): Promise<boolean[]> => {
	const results: boolean[] = [];
	for (const _ of A.range(1, count)) {
		results.push(await reserveRateLimit(db, BUCKET, LIMIT, now));
	}
	return results;
};

describe("rate limit repository", (): void => {
	it("builds a bucket key from the bucket and subject", (): void => {
		expect(BUCKET).toBe("login:192.0.2.1");
	});

	it("allows the maximum within the window, then blocks, then allows after the window", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		expect(await reserveMany(db, LIMIT.MAX, TEST_NOW)).toEqual(
			A.makeWithIndex(LIMIT.MAX, (): boolean => true),
		);
		expect(await reserveRateLimit(db, BUCKET, LIMIT, TEST_NOW + 1)).toBe(false);
		expect(
			await reserveRateLimit(
				db,
				rateLimitBucket(MARKETPLACE_RATE_BUCKET.LOGIN, "192.0.2.2"),
				LIMIT,
				TEST_NOW + 1,
			),
		).toBe(true);
		expect(
			await reserveRateLimit(db, BUCKET, LIMIT, TEST_NOW + LIMIT.WINDOW_MS - 1),
		).toBe(false);
		expect(
			await reserveRateLimit(db, BUCKET, LIMIT, TEST_NOW + LIMIT.WINDOW_MS),
		).toBe(true);
	});

	it("prunes entries older than the cutoff", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		await reserveMany(db, 3, TEST_NOW);
		await reserveRateLimit(db, BUCKET, LIMIT, TEST_NOW + 10);
		expect(await pruneRateLimits(db, TEST_NOW + 10)).toBe(3);
		expect(await pruneRateLimits(db, TEST_NOW + 11)).toBe(1);
	});
});
