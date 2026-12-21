import { CUSTOMER_STATUS, type TCustomerStatus } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import {
	sessionInputSchema,
	type TMarketplaceSession,
	type TMarketplaceSessionWithCustomer,
	type TSessionInput,
} from "../schema/account";
import { changedRows } from "./shared";

type TSessionCustomerRow = {
	id: string;
	customer_id: string;
	created_at: number;
	last_seen_at: number;
	expires_at: number;
	email: string;
	name: string;
	status: TCustomerStatus;
	email_verified_at: number | null;
	last_login_at: number | null;
	customer_created_at: number;
	customer_updated_at: number;
};

const SQL = {
	INSERT:
		"INSERT INTO mp_customer_sessions (id, customer_id, created_at, last_seen_at, expires_at) VALUES (?, ?, ?, ?, ?)",
	ACTIVE:
		"SELECT s.id, s.customer_id, s.created_at, s.last_seen_at, s.expires_at, c.email, c.name, c.status, c.email_verified_at, c.last_login_at, c.created_at AS customer_created_at, c.updated_at AS customer_updated_at FROM mp_customer_sessions s JOIN mp_customers c ON c.id = s.customer_id WHERE s.id = ? AND s.expires_at > ? AND c.status = ?",
	TOUCH: "UPDATE mp_customer_sessions SET last_seen_at = ? WHERE id = ?",
	DELETE: "DELETE FROM mp_customer_sessions WHERE id = ?",
	DELETE_FOR_CUSTOMER:
		"DELETE FROM mp_customer_sessions WHERE customer_id = ? AND (? IS NULL OR id <> ?)",
	PRUNE: "DELETE FROM mp_customer_sessions WHERE expires_at <= ?",
} as const;

const toSessionWithCustomer = (
	row: TSessionCustomerRow,
): TMarketplaceSessionWithCustomer => ({
	id: row.id,
	customerId: row.customer_id,
	createdAt: row.created_at,
	lastSeenAt: row.last_seen_at,
	expiresAt: row.expires_at,
	customer: {
		id: row.customer_id,
		email: row.email,
		name: row.name,
		status: row.status,
		emailVerifiedAt: row.email_verified_at,
		lastLoginAt: row.last_login_at,
		createdAt: row.customer_created_at,
		updatedAt: row.customer_updated_at,
	},
});

export const createCustomerSession = async (
	db: TMarketplaceDatabase,
	values: TSessionInput,
	now: number,
): Promise<TMarketplaceSession> => {
	const input = sessionInputSchema.parse(values);
	await db
		.prepare(SQL.INSERT)
		.bind(input.id, input.customerId, now, now, input.expiresAt)
		.run();
	return {
		id: input.id,
		customerId: input.customerId,
		createdAt: now,
		lastSeenAt: now,
		expiresAt: input.expiresAt,
	};
};

export const getActiveSession = async (
	db: TMarketplaceDatabase,
	id: string,
	now: number,
): Promise<TMarketplaceSessionWithCustomer | null> => {
	const row = await db
		.prepare(SQL.ACTIVE)
		.bind(id, now, CUSTOMER_STATUS.ACTIVE)
		.first<TSessionCustomerRow>();
	return row ? toSessionWithCustomer(row) : null;
};

export const touchSession = async (
	db: TMarketplaceDatabase,
	id: string,
	now: number,
): Promise<void> => {
	await db.prepare(SQL.TOUCH).bind(now, id).run();
};

export const deleteSession = async (
	db: TMarketplaceDatabase,
	id: string,
): Promise<void> => {
	await db.prepare(SQL.DELETE).bind(id).run();
};

export const deleteCustomerSessions = async (
	db: TMarketplaceDatabase,
	customerId: string,
	keepSessionId: string | null,
): Promise<number> => {
	const result = await db
		.prepare(SQL.DELETE_FOR_CUSTOMER)
		.bind(customerId, keepSessionId, keepSessionId)
		.run();
	return changedRows(result);
};

export const pruneExpiredSessions = async (
	db: TMarketplaceDatabase,
	now: number,
): Promise<number> => {
	const result = await db.prepare(SQL.PRUNE).bind(now).run();
	return changedRows(result);
};
