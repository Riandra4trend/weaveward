import { describe, expect, it } from "vitest";
import { CUSTOMER_STATUS, MARKETPLACE_SESSION } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import { createCustomer, setCustomerStatus } from "./customers";
import {
	createCustomerSession,
	deleteCustomerSessions,
	deleteSession,
	getActiveSession,
	pruneExpiredSessions,
	touchSession,
} from "./sessions";

const EXPIRES_AT = TEST_NOW + MARKETPLACE_SESSION.LIFETIME_MS;

const createTestCustomer = async (
	db: TMarketplaceDatabase,
	email: string,
): Promise<string> =>
	(await createCustomer(db, { email, passwordHash: "hash" }, TEST_NOW)).id;

describe("session repository", (): void => {
	it("creates a session and returns it with the customer while active", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const customerId = await createTestCustomer(db, "s@example.com");
		const session = await createCustomerSession(
			db,
			{ id: "session-1", customerId, expiresAt: EXPIRES_AT },
			TEST_NOW,
		);
		expect(session).toEqual({
			id: "session-1",
			customerId,
			createdAt: TEST_NOW,
			lastSeenAt: TEST_NOW,
			expiresAt: EXPIRES_AT,
		});
		const active = await getActiveSession(db, "session-1", TEST_NOW + 1);
		expect(active?.customer.email).toBe("s@example.com");
		expect(active?.customer).not.toHaveProperty("passwordHash");
		await touchSession(db, "session-1", TEST_NOW + 5);
		expect(
			(await getActiveSession(db, "session-1", TEST_NOW + 6))?.lastSeenAt,
		).toBe(TEST_NOW + 5);
		expect(await getActiveSession(db, "missing", TEST_NOW)).toBeNull();
	});

	it("ignores an expired session", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const customerId = await createTestCustomer(db, "e@example.com");
		await createCustomerSession(
			db,
			{ id: "session-1", customerId, expiresAt: EXPIRES_AT },
			TEST_NOW,
		);
		expect(
			await getActiveSession(db, "session-1", EXPIRES_AT - 1),
		).not.toBeNull();
		expect(await getActiveSession(db, "session-1", EXPIRES_AT)).toBeNull();
	});

	it("ignores the session of a disabled customer", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const customerId = await createTestCustomer(db, "d@example.com");
		await createCustomerSession(
			db,
			{ id: "session-1", customerId, expiresAt: EXPIRES_AT },
			TEST_NOW,
		);
		await setCustomerStatus(db, customerId, CUSTOMER_STATUS.DISABLED, TEST_NOW);
		expect(await getActiveSession(db, "session-1", TEST_NOW)).toBeNull();
	});

	it("deletes sessions individually, per customer and when expired", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const customerId = await createTestCustomer(db, "x@example.com");
		const otherId = await createTestCustomer(db, "y@example.com");
		await createCustomerSession(
			db,
			{ id: "keep", customerId, expiresAt: EXPIRES_AT },
			TEST_NOW,
		);
		await createCustomerSession(
			db,
			{ id: "drop", customerId, expiresAt: EXPIRES_AT },
			TEST_NOW,
		);
		await createCustomerSession(
			db,
			{ id: "other", customerId: otherId, expiresAt: EXPIRES_AT },
			TEST_NOW,
		);
		await createCustomerSession(
			db,
			{ id: "stale", customerId: otherId, expiresAt: TEST_NOW + 10 },
			TEST_NOW,
		);
		expect(await deleteCustomerSessions(db, customerId, "keep")).toBe(1);
		expect(await getActiveSession(db, "keep", TEST_NOW)).not.toBeNull();
		expect(await getActiveSession(db, "drop", TEST_NOW)).toBeNull();
		expect(await pruneExpiredSessions(db, TEST_NOW + 10)).toBe(1);
		await deleteSession(db, "other");
		expect(await getActiveSession(db, "other", TEST_NOW)).toBeNull();
		expect(await deleteCustomerSessions(db, customerId, null)).toBe(1);
		expect(await getActiveSession(db, "keep", TEST_NOW)).toBeNull();
	});
});
