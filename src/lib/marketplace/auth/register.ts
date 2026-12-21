import { logger } from "@/lib/logger";
import {
	CUSTOMER_STATUS,
	MARKETPLACE_LOG_EVENT,
	MARKETPLACE_RATE_BUCKET,
	MARKETPLACE_RATE_LIMIT,
	TOKEN_PURPOSE,
} from "../constants";
import { isAppError } from "@/lib/http";
import { ERROR_CODE } from "@/lib/http";
import { createCustomer, getCustomerByEmail } from "../repository/customers";
import { toCustomerSummary } from "../repository/customer-row";
import type { TMarketplaceCustomer } from "../schema/account";
import type { TAuthDeps } from "./deps";
import { sendVerificationEmail } from "./emails";
import { hashCustomerPassword } from "./password";
import { recordTermsAccepted } from "./preferences";
import { RATE_SUBJECT, reserveAuthAttempt } from "./rate-limit";
import type { TRegisterInput } from "./schema";
import { issueAuthToken } from "./tokens";

const sendVerification = async (
	deps: TAuthDeps,
	customer: TMarketplaceCustomer,
	now: number,
): Promise<void> => {
	const token = await issueAuthToken(
		deps.db,
		customer.id,
		TOKEN_PURPOSE.VERIFY,
		now,
	);
	await sendVerificationEmail(deps, toCustomerSummary(customer), token, now);
};

const createOrNull = async (
	deps: TAuthDeps,
	input: TRegisterInput,
	passwordHash: string,
	now: number,
): Promise<TMarketplaceCustomer | null> => {
	try {
		return await createCustomer(
			deps.db,
			{
				email: input.email,
				name: input.name,
				passwordHash,
			},
			now,
		);
	} catch (error) {
		if (isAppError(error) && error.code === ERROR_CODE.CONFLICT) {
			return null;
		}
		throw error;
	}
};

export const registerCustomer = async (
	deps: TAuthDeps,
	input: TRegisterInput,
	clientAddress: string,
	now: number,
): Promise<void> => {
	await reserveAuthAttempt(
		deps.db,
		MARKETPLACE_RATE_BUCKET.REGISTER,
		MARKETPLACE_RATE_LIMIT.REGISTER,
		[{ subject: RATE_SUBJECT.ADDRESS, value: clientAddress }],
		now,
	);
	const passwordHash = await hashCustomerPassword(input.password);
	const existing = await getCustomerByEmail(deps.db, input.email);
	if (existing) {
		if (
			existing.emailVerifiedAt === null &&
			existing.status === CUSTOMER_STATUS.ACTIVE
		) {
			await sendVerification(deps, existing, now);
		}
		return;
	}
	const customer = await createOrNull(deps, input, passwordHash, now);
	if (!customer) {
		return;
	}
	await recordTermsAccepted(deps.db, customer.id, now);
	await sendVerification(deps, customer, now);
	logger.info(MARKETPLACE_LOG_EVENT.CUSTOMER_REGISTERED, {
		customerId: customer.id,
	});
};
