import { logger } from "@/lib/logger";
import {
	CUSTOMER_STATUS,
	MARKETPLACE_LOG_EVENT,
	MARKETPLACE_RATE_BUCKET,
	MARKETPLACE_RATE_LIMIT,
} from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { toCustomerSummary } from "../repository/customer-row";
import {
	getCustomerByEmail,
	recordCustomerLogin,
} from "../repository/customers";
import { deleteSession } from "../repository/sessions";
import type { TMarketplaceCustomerSummary } from "../schema/account";
import { claimGuestPurchases } from "./claim";
import type { TAuthDeps } from "./deps";
import { invalidCredentials } from "./errors";
import { verifyCustomerPassword } from "./password";
import { RATE_SUBJECT, reserveAuthAttempt } from "./rate-limit";
import type { TLoginInput } from "./schema";
import {
	openCustomerSession,
	sessionIdForToken,
	type TSessionGrant,
} from "./session";

export type TLoginResult = {
	session: TSessionGrant;
	customer: TMarketplaceCustomerSummary;
};

export const loginCustomer = async (
	deps: TAuthDeps,
	input: TLoginInput,
	clientAddress: string,
	now: number,
): Promise<TLoginResult> => {
	await reserveAuthAttempt(
		deps.db,
		MARKETPLACE_RATE_BUCKET.LOGIN,
		MARKETPLACE_RATE_LIMIT.LOGIN,
		[
			{ subject: RATE_SUBJECT.ADDRESS, value: clientAddress },
			{ subject: RATE_SUBJECT.EMAIL, value: input.email },
		],
		now,
	);
	const customer = await getCustomerByEmail(deps.db, input.email);
	const matches = await verifyCustomerPassword(
		input.password,
		customer?.passwordHash ?? null,
	);
	if (!customer || !matches || customer.status !== CUSTOMER_STATUS.ACTIVE) {
		logger.warn(MARKETPLACE_LOG_EVENT.CUSTOMER_LOGIN_FAILED, {
			known: Boolean(customer),
		});
		throw invalidCredentials();
	}
	const summary = toCustomerSummary(
		await recordCustomerLogin(deps.db, customer.id, now),
	);
	const session = await openCustomerSession(deps.db, customer.id, now);
	await claimGuestPurchases(deps.db, summary, now);
	logger.info(MARKETPLACE_LOG_EVENT.CUSTOMER_LOGGED_IN, {
		customerId: customer.id,
	});
	return { session, customer: summary };
};

export const logoutCustomer = async (
	db: TMarketplaceDatabase,
	token: string | null,
): Promise<void> => {
	if (!token) {
		return;
	}
	await deleteSession(db, await sessionIdForToken(token));
	logger.info(MARKETPLACE_LOG_EVENT.CUSTOMER_LOGGED_OUT, {});
};
