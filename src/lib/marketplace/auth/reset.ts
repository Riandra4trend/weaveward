import { logger } from "@/lib/logger";
import {
	CUSTOMER_STATUS,
	MARKETPLACE_LOG_EVENT,
	MARKETPLACE_RATE_BUCKET,
	MARKETPLACE_RATE_LIMIT,
	TOKEN_PURPOSE,
} from "../constants";
import { toCustomerSummary } from "../repository/customer-row";
import {
	getCustomerByEmail,
	markCustomerVerified,
	updateCustomerPassword,
} from "../repository/customers";
import { invalidateAuthTokens } from "../repository/auth-tokens";
import { deleteCustomerSessions } from "../repository/sessions";
import { claimGuestPurchases } from "./claim";
import type { TAuthDeps } from "./deps";
import { sendPasswordResetEmail } from "./emails";
import { invalidAuthToken } from "./errors";
import { hashCustomerPassword } from "./password";
import { RATE_SUBJECT, reserveAuthAttempt } from "./rate-limit";
import type { TForgotInput, TResetInput } from "./schema";
import { issueAuthToken, redeemAuthToken } from "./tokens";

export const reservePasswordReset = async (
	deps: TAuthDeps,
	input: TForgotInput,
	clientAddress: string,
	now: number,
): Promise<void> => {
	await reserveAuthAttempt(
		deps.db,
		MARKETPLACE_RATE_BUCKET.PASSWORD_RESET,
		MARKETPLACE_RATE_LIMIT.PASSWORD_RESET,
		[
			{ subject: RATE_SUBJECT.ADDRESS, value: clientAddress },
			{ subject: RATE_SUBJECT.EMAIL, value: input.email },
		],
		now,
	);
};

export const sendPasswordReset = async (
	deps: TAuthDeps,
	input: TForgotInput,
	now: number,
): Promise<void> => {
	const customer = await getCustomerByEmail(deps.db, input.email);
	if (!customer || customer.status !== CUSTOMER_STATUS.ACTIVE) {
		return;
	}
	const token = await issueAuthToken(
		deps.db,
		customer.id,
		TOKEN_PURPOSE.RESET,
		now,
	);
	await sendPasswordResetEmail(deps, toCustomerSummary(customer), token, now);
};

export const requestPasswordReset = async (
	deps: TAuthDeps,
	input: TForgotInput,
	clientAddress: string,
	now: number,
): Promise<void> => {
	await reservePasswordReset(deps, input, clientAddress, now);
	await sendPasswordReset(deps, input, now);
};

export const resetCustomerPassword = async (
	deps: TAuthDeps,
	input: TResetInput,
	now: number,
): Promise<void> => {
	const customerId = await redeemAuthToken(
		deps.db,
		input.token,
		TOKEN_PURPOSE.RESET,
		now,
	);
	if (!customerId) {
		throw invalidAuthToken();
	}
	await updateCustomerPassword(
		deps.db,
		customerId,
		await hashCustomerPassword(input.password),
		now,
	);
	await deleteCustomerSessions(deps.db, customerId, null);
	await invalidateAuthTokens(deps.db, customerId, TOKEN_PURPOSE.RESET, now);
	const customer = toCustomerSummary(
		await markCustomerVerified(deps.db, customerId, now),
	);
	await claimGuestPurchases(deps.db, customer, now);
	logger.info(MARKETPLACE_LOG_EVENT.CUSTOMER_PASSWORD_RESET, { customerId });
};
