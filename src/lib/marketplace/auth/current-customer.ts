import "server-only";
import { cookies } from "next/headers";
import { logger } from "@/lib/logger";
import { MARKETPLACE_COOKIE, MARKETPLACE_LOG_EVENT } from "../constants";
import { marketplaceDatabase } from "../database";
import { marketplaceUnauthorized } from "../errors";
import type { TMarketplaceSessionWithCustomer } from "../schema/account";
import { isSessionTokenShape, sessionTokenFromRequest } from "./cookie";
import { resolveCustomerSession } from "./session";

export const getCurrentCustomer =
	async (): Promise<TMarketplaceSessionWithCustomer | null> => {
		const token = (await cookies()).get(MARKETPLACE_COOKIE.SESSION)?.value;
		if (!isSessionTokenShape(token)) {
			return null;
		}
		try {
			return await resolveCustomerSession(
				await marketplaceDatabase(),
				token,
				Date.now(),
			);
		} catch (error) {
			logger.warn(MARKETPLACE_LOG_EVENT.STORAGE_UNAVAILABLE, { error });
			return null;
		}
	};

export const optionalCustomerSession = async (
	request: Request,
): Promise<TMarketplaceSessionWithCustomer | null> => {
	const token = sessionTokenFromRequest(request);
	return token
		? resolveCustomerSession(await marketplaceDatabase(), token, Date.now())
		: null;
};

export const requireCustomerSession = async (
	request: Request,
): Promise<TMarketplaceSessionWithCustomer> => {
	const session = await optionalCustomerSession(request);
	if (!session) {
		throw marketplaceUnauthorized();
	}
	return session;
};
