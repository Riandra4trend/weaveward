import { logger } from "@/lib/logger";
import {
	MARKETPLACE_LOG_EVENT,
	MARKETPLACE_RATE_BUCKET,
	MARKETPLACE_RATE_LIMIT,
	TOKEN_PURPOSE,
} from "../constants";
import { toCustomerSummary } from "../repository/customer-row";
import { markCustomerVerified, requireCustomer } from "../repository/customers";
import type { TMarketplaceSessionWithCustomer } from "../schema/account";
import { claimGuestPurchases } from "./claim";
import type { TAuthDeps } from "./deps";
import { sendVerificationEmail, sendWelcomeEmail } from "./emails";
import { invalidAuthToken } from "./errors";
import type { TLoginResult } from "./login";
import { RATE_SUBJECT, reserveAuthAttempt } from "./rate-limit";
import { openCustomerSession } from "./session";
import { issueAuthToken, redeemAuthToken } from "./tokens";

export const verifyCustomerEmail = async (
	deps: TAuthDeps,
	token: string,
	now: number,
): Promise<TLoginResult> => {
	const customerId = await redeemAuthToken(
		deps.db,
		token,
		TOKEN_PURPOSE.VERIFY,
		now,
	);
	if (!customerId) {
		throw invalidAuthToken();
	}
	const before = await requireCustomer(deps.db, customerId);
	const customer = toCustomerSummary(
		await markCustomerVerified(deps.db, customerId, now),
	);
	await claimGuestPurchases(deps.db, customer, now);
	if (before.emailVerifiedAt === null) {
		await sendWelcomeEmail(deps, customer, now);
	}
	const session = await openCustomerSession(deps.db, customerId, now);
	logger.info(MARKETPLACE_LOG_EVENT.CUSTOMER_VERIFIED, { customerId });
	return { session, customer };
};

export const resendVerification = async (
	deps: TAuthDeps,
	session: TMarketplaceSessionWithCustomer,
	now: number,
): Promise<void> => {
	if (session.customer.emailVerifiedAt !== null) {
		return;
	}
	await reserveAuthAttempt(
		deps.db,
		MARKETPLACE_RATE_BUCKET.REGISTER,
		MARKETPLACE_RATE_LIMIT.REGISTER,
		[{ subject: RATE_SUBJECT.EMAIL, value: session.customer.email }],
		now,
	);
	const token = await issueAuthToken(
		deps.db,
		session.customerId,
		TOKEN_PURPOSE.VERIFY,
		now,
	);
	await sendVerificationEmail(deps, session.customer, token, now);
};
