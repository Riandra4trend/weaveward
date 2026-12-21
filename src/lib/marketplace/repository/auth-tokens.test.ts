import { describe, expect, it } from "vitest";
import { MARKETPLACE_TOKEN_LIFETIME_MS, TOKEN_PURPOSE } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import {
	consumeAuthToken,
	createAuthToken,
	invalidateAuthTokens,
	pruneAuthTokens,
} from "./auth-tokens";
import { createCustomer } from "./customers";

const EXPIRES_AT = TEST_NOW + MARKETPLACE_TOKEN_LIFETIME_MS.RESET;

const createTestCustomer = async (db: TMarketplaceDatabase): Promise<string> =>
	(
		await createCustomer(
			db,
			{ email: "t@example.com", passwordHash: "hash" },
			TEST_NOW,
		)
	).id;

describe("auth token repository", (): void => {
	it("consumes a token exactly once", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const customerId = await createTestCustomer(db);
		const token = await createAuthToken(
			db,
			{
				customerId,
				purpose: TOKEN_PURPOSE.RESET,
				tokenHash: "hash-1",
				expiresAt: EXPIRES_AT,
			},
			TEST_NOW,
		);
		expect(token.usedAt).toBeNull();
		expect(token.createdAt).toBe(TEST_NOW);
		expect(
			await consumeAuthToken(db, "hash-1", TOKEN_PURPOSE.RESET, TEST_NOW),
		).toBe(customerId);
		expect(
			await consumeAuthToken(db, "hash-1", TOKEN_PURPOSE.RESET, TEST_NOW),
		).toBeNull();
	});

	it("rejects an expired token and a token used for the wrong purpose", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const customerId = await createTestCustomer(db);
		await createAuthToken(
			db,
			{
				customerId,
				purpose: TOKEN_PURPOSE.VERIFY,
				tokenHash: "hash-1",
				expiresAt: EXPIRES_AT,
			},
			TEST_NOW,
		);
		expect(
			await consumeAuthToken(db, "hash-1", TOKEN_PURPOSE.RESET, TEST_NOW),
		).toBeNull();
		expect(
			await consumeAuthToken(db, "hash-1", TOKEN_PURPOSE.VERIFY, EXPIRES_AT),
		).toBeNull();
		expect(
			await consumeAuthToken(db, "unknown", TOKEN_PURPOSE.VERIFY, TEST_NOW),
		).toBeNull();
		expect(
			await consumeAuthToken(
				db,
				"hash-1",
				TOKEN_PURPOSE.VERIFY,
				EXPIRES_AT - 1,
			),
		).toBe(customerId);
	});

	it("invalidates unused tokens of one purpose and prunes spent ones", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const customerId = await createTestCustomer(db);
		await createAuthToken(
			db,
			{
				customerId,
				purpose: TOKEN_PURPOSE.RESET,
				tokenHash: "reset-1",
				expiresAt: EXPIRES_AT,
			},
			TEST_NOW,
		);
		await createAuthToken(
			db,
			{
				customerId,
				purpose: TOKEN_PURPOSE.VERIFY,
				tokenHash: "verify-1",
				expiresAt: EXPIRES_AT,
			},
			TEST_NOW,
		);
		expect(
			await invalidateAuthTokens(db, customerId, TOKEN_PURPOSE.RESET, TEST_NOW),
		).toBe(1);
		expect(
			await consumeAuthToken(db, "reset-1", TOKEN_PURPOSE.RESET, TEST_NOW),
		).toBeNull();
		expect(await pruneAuthTokens(db, TEST_NOW)).toBe(1);
		expect(
			await consumeAuthToken(db, "verify-1", TOKEN_PURPOSE.VERIFY, TEST_NOW),
		).toBe(customerId);
	});
});
