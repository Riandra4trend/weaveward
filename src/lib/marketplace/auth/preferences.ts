import type { TMarketplaceDatabase } from "../database/types";
import { changedRows, fromFlag, toFlag } from "../repository/shared";

export type TCustomerPreferences = {
	customerId: string;
	productUpdates: boolean;
	termsAcceptedAt: number | null;
	deletionRequestedAt: number | null;
	deletionReason: string | null;
	updatedAt: number | null;
};

type TPreferencesRow = {
	customer_id: string;
	product_updates: number;
	terms_accepted_at: number | null;
	deletion_requested_at: number | null;
	deletion_reason: string | null;
	updated_at: number;
};

const SQL = {
	BY_CUSTOMER: "SELECT * FROM mp_customer_preferences WHERE customer_id = ?",
	ACCEPT_TERMS:
		"INSERT INTO mp_customer_preferences (customer_id, terms_accepted_at, updated_at) VALUES (?, ?, ?) ON CONFLICT (customer_id) DO UPDATE SET terms_accepted_at = excluded.terms_accepted_at, updated_at = excluded.updated_at",
	SET_PRODUCT_UPDATES:
		"INSERT INTO mp_customer_preferences (customer_id, product_updates, updated_at) VALUES (?, ?, ?) ON CONFLICT (customer_id) DO UPDATE SET product_updates = excluded.product_updates, updated_at = excluded.updated_at",
	REQUEST_DELETION:
		"INSERT INTO mp_customer_preferences (customer_id, deletion_requested_at, deletion_reason, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT (customer_id) DO UPDATE SET deletion_requested_at = excluded.deletion_requested_at, deletion_reason = excluded.deletion_reason, updated_at = excluded.updated_at WHERE mp_customer_preferences.deletion_requested_at IS NULL",
} as const;

export const defaultCustomerPreferences = (
	customerId: string,
): TCustomerPreferences => ({
	customerId,
	productUpdates: true,
	termsAcceptedAt: null,
	deletionRequestedAt: null,
	deletionReason: null,
	updatedAt: null,
});

export const getCustomerPreferences = async (
	db: TMarketplaceDatabase,
	customerId: string,
): Promise<TCustomerPreferences> => {
	const row = await db
		.prepare(SQL.BY_CUSTOMER)
		.bind(customerId)
		.first<TPreferencesRow>();
	return row
		? {
				customerId: row.customer_id,
				productUpdates: fromFlag(row.product_updates),
				termsAcceptedAt: row.terms_accepted_at,
				deletionRequestedAt: row.deletion_requested_at,
				deletionReason: row.deletion_reason,
				updatedAt: row.updated_at,
			}
		: defaultCustomerPreferences(customerId);
};

export const recordTermsAccepted = async (
	db: TMarketplaceDatabase,
	customerId: string,
	now: number,
): Promise<void> => {
	await db.prepare(SQL.ACCEPT_TERMS).bind(customerId, now, now).run();
};

export const setProductUpdates = async (
	db: TMarketplaceDatabase,
	customerId: string,
	enabled: boolean,
	now: number,
): Promise<void> => {
	await db
		.prepare(SQL.SET_PRODUCT_UPDATES)
		.bind(customerId, toFlag(enabled), now)
		.run();
};

export const recordDeletionRequest = async (
	db: TMarketplaceDatabase,
	customerId: string,
	reason: string,
	now: number,
): Promise<boolean> => {
	const result = await db
		.prepare(SQL.REQUEST_DELETION)
		.bind(customerId, now, reason || null, now)
		.run();
	return changedRows(result) > 0;
};
