import { MARKETPLACE_SESSION } from "../constants";
import { hashToken, randomToken } from "../crypto";
import type { TMarketplaceDatabase } from "../database/types";
import {
	createCustomerSession,
	getActiveSession,
} from "../repository/sessions";
import type { TMarketplaceSessionWithCustomer } from "../schema/account";

export type TSessionGrant = {
	token: string;
	sessionId: string;
	expiresAt: number;
};

export const SESSION_REFRESH_INTERVAL_MS = 3_600_000;

const SQL = {
	EXTEND:
		"UPDATE mp_customer_sessions SET last_seen_at = ?, expires_at = ? WHERE id = ?",
} as const;

export const sessionIdForToken = (token: string): Promise<string> =>
	hashToken(token);

export const openCustomerSession = async (
	db: TMarketplaceDatabase,
	customerId: string,
	now: number,
): Promise<TSessionGrant> => {
	const token = randomToken();
	const sessionId = await sessionIdForToken(token);
	const session = await createCustomerSession(
		db,
		{
			id: sessionId,
			customerId,
			expiresAt: now + MARKETPLACE_SESSION.LIFETIME_MS,
		},
		now,
	);
	return { token, sessionId, expiresAt: session.expiresAt };
};

export const resolveCustomerSession = async (
	db: TMarketplaceDatabase,
	token: string,
	now: number,
): Promise<TMarketplaceSessionWithCustomer | null> => {
	const session = await getActiveSession(
		db,
		await sessionIdForToken(token),
		now,
	);
	if (!session || now - session.lastSeenAt < SESSION_REFRESH_INTERVAL_MS) {
		return session;
	}
	const expiresAt = now + MARKETPLACE_SESSION.LIFETIME_MS;
	await db.prepare(SQL.EXTEND).bind(now, expiresAt, session.id).run();
	return { ...session, lastSeenAt: now, expiresAt };
};
