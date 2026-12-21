import { match } from "ts-pattern";
import {
	MARKETPLACE_TOKEN_LIFETIME_MS,
	TOKEN_PURPOSE,
	type TTokenPurpose,
} from "../constants";
import { hashToken, randomToken } from "../crypto";
import type { TMarketplaceDatabase } from "../database/types";
import {
	consumeAuthToken,
	createAuthToken,
	invalidateAuthTokens,
} from "../repository/auth-tokens";

export const tokenLifetime = (purpose: TTokenPurpose): number =>
	match(purpose)
		.with(
			TOKEN_PURPOSE.VERIFY,
			(): number => MARKETPLACE_TOKEN_LIFETIME_MS.VERIFY,
		)
		.with(
			TOKEN_PURPOSE.RESET,
			(): number => MARKETPLACE_TOKEN_LIFETIME_MS.RESET,
		)
		.exhaustive();

export const issueAuthToken = async (
	db: TMarketplaceDatabase,
	customerId: string,
	purpose: TTokenPurpose,
	now: number,
): Promise<string> => {
	await invalidateAuthTokens(db, customerId, purpose, now);
	const token = randomToken();
	await createAuthToken(
		db,
		{
			customerId,
			purpose,
			tokenHash: await hashToken(token),
			expiresAt: now + tokenLifetime(purpose),
		},
		now,
	);
	return token;
};

export const redeemAuthToken = async (
	db: TMarketplaceDatabase,
	token: string,
	purpose: TTokenPurpose,
	now: number,
): Promise<string | null> =>
	consumeAuthToken(db, await hashToken(token), purpose, now);
