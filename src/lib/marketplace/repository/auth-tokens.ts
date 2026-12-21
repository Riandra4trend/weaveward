import type { TTokenPurpose } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import {
	authTokenInputSchema,
	type TAuthTokenInput,
	type TMarketplaceAuthToken,
} from "../schema/account";
import { changedRows, newId } from "./shared";

type TConsumedTokenRow = { customer_id: string };

const SQL = {
	INSERT:
		"INSERT INTO mp_auth_tokens (id, customer_id, purpose, token_hash, expires_at, used_at, created_at) VALUES (?, ?, ?, ?, ?, NULL, ?)",
	CONSUME:
		"UPDATE mp_auth_tokens SET used_at = ? WHERE token_hash = ? AND purpose = ? AND used_at IS NULL AND expires_at > ? RETURNING customer_id",
	INVALIDATE:
		"UPDATE mp_auth_tokens SET used_at = ? WHERE customer_id = ? AND purpose = ? AND used_at IS NULL",
	PRUNE:
		"DELETE FROM mp_auth_tokens WHERE expires_at <= ? OR used_at IS NOT NULL",
} as const;

export const createAuthToken = async (
	db: TMarketplaceDatabase,
	values: TAuthTokenInput,
	now: number,
): Promise<TMarketplaceAuthToken> => {
	const input = authTokenInputSchema.parse(values);
	const id = newId();
	await db
		.prepare(SQL.INSERT)
		.bind(
			id,
			input.customerId,
			input.purpose,
			input.tokenHash,
			input.expiresAt,
			now,
		)
		.run();
	return {
		id,
		customerId: input.customerId,
		purpose: input.purpose,
		tokenHash: input.tokenHash,
		expiresAt: input.expiresAt,
		usedAt: null,
		createdAt: now,
	};
};

export const consumeAuthToken = async (
	db: TMarketplaceDatabase,
	tokenHash: string,
	purpose: TTokenPurpose,
	now: number,
): Promise<string | null> => {
	const row = await db
		.prepare(SQL.CONSUME)
		.bind(now, tokenHash, purpose, now)
		.first<TConsumedTokenRow>();
	return row?.customer_id ?? null;
};

export const invalidateAuthTokens = async (
	db: TMarketplaceDatabase,
	customerId: string,
	purpose: TTokenPurpose,
	now: number,
): Promise<number> => {
	const result = await db
		.prepare(SQL.INVALIDATE)
		.bind(now, customerId, purpose)
		.run();
	return changedRows(result);
};

export const pruneAuthTokens = async (
	db: TMarketplaceDatabase,
	now: number,
): Promise<number> => {
	const result = await db.prepare(SQL.PRUNE).bind(now).run();
	return changedRows(result);
};
