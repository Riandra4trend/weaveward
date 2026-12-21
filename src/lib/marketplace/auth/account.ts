import { logger } from "@/lib/logger";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_LOG_EVENT } from "../constants";
import { marketplaceConflict } from "../errors";
import { notifyAccountDeletionRequest } from "../fulfilment";
import { toCustomerSummary } from "../repository/customer-row";
import {
	requireCustomer,
	updateCustomerPassword,
	updateCustomerProfile,
} from "../repository/customers";
import { deleteCustomerSessions } from "../repository/sessions";
import type {
	TMarketplaceCustomerSummary,
	TMarketplaceSessionWithCustomer,
} from "../schema/account";
import type { TAuthDeps } from "./deps";
import { wrongCurrentPassword } from "./errors";
import { hashCustomerPassword, verifyCustomerPassword } from "./password";
import {
	getCustomerPreferences,
	recordDeletionRequest,
	setProductUpdates,
	type TCustomerPreferences,
} from "./preferences";
import type {
	TChangePasswordInput,
	TDeletionInput,
	TPreferencesInput,
	TProfileInput,
} from "./schema";

const FIELD = {
	CURRENT_PASSWORD: "currentPassword",
	PASSWORD: "password",
} as const;

const requirePassword = async (
	deps: TAuthDeps,
	customerId: string,
	password: string,
	field: string,
): Promise<void> => {
	const customer = await requireCustomer(deps.db, customerId);
	if (!(await verifyCustomerPassword(password, customer.passwordHash))) {
		throw wrongCurrentPassword(field);
	}
};

export const changeCustomerPassword = async (
	deps: TAuthDeps,
	session: TMarketplaceSessionWithCustomer,
	input: TChangePasswordInput,
	now: number,
): Promise<void> => {
	await requirePassword(
		deps,
		session.customerId,
		input.currentPassword,
		FIELD.CURRENT_PASSWORD,
	);
	await updateCustomerPassword(
		deps.db,
		session.customerId,
		await hashCustomerPassword(input.newPassword),
		now,
	);
	await deleteCustomerSessions(deps.db, session.customerId, session.id);
	logger.info(MARKETPLACE_LOG_EVENT.CUSTOMER_PASSWORD_CHANGED, {
		customerId: session.customerId,
	});
};

export const updateCustomerName = async (
	deps: TAuthDeps,
	session: TMarketplaceSessionWithCustomer,
	input: TProfileInput,
	now: number,
): Promise<TMarketplaceCustomerSummary> =>
	toCustomerSummary(
		await updateCustomerProfile(deps.db, session.customerId, input, now),
	);

export const updateCustomerPreferences = async (
	deps: TAuthDeps,
	session: TMarketplaceSessionWithCustomer,
	input: TPreferencesInput,
	now: number,
): Promise<TCustomerPreferences> => {
	await setProductUpdates(
		deps.db,
		session.customerId,
		input.productUpdates,
		now,
	);
	return getCustomerPreferences(deps.db, session.customerId);
};

export const requestCustomerDeletion = async (
	deps: TAuthDeps,
	session: TMarketplaceSessionWithCustomer,
	input: TDeletionInput,
	now: number,
): Promise<void> => {
	await requirePassword(
		deps,
		session.customerId,
		input.password,
		FIELD.PASSWORD,
	);
	const recorded = await recordDeletionRequest(
		deps.db,
		session.customerId,
		input.reason,
		now,
	);
	if (!recorded) {
		throw marketplaceConflict(
			MARKETPLACE_MESSAGE.AUTH.DELETION_ALREADY_REQUESTED,
		);
	}
	logger.info(MARKETPLACE_LOG_EVENT.CUSTOMER_DELETION_REQUESTED, {
		customerId: session.customerId,
	});
	await notifyAccountDeletionRequest(
		deps.db,
		session.customer,
		input.reason,
		now,
	);
};
