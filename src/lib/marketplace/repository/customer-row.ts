import type { TCustomerStatus } from "../constants";
import type {
	TMarketplaceCustomer,
	TMarketplaceCustomerSummary,
} from "../schema/account";

export type TCustomerRow = {
	id: string;
	email: string;
	name: string;
	password_hash: string;
	status: TCustomerStatus;
	email_verified_at: number | null;
	last_login_at: number | null;
	created_at: number;
	updated_at: number;
};

export const toCustomer = (row: TCustomerRow): TMarketplaceCustomer => ({
	id: row.id,
	email: row.email,
	name: row.name,
	passwordHash: row.password_hash,
	status: row.status,
	emailVerifiedAt: row.email_verified_at,
	lastLoginAt: row.last_login_at,
	createdAt: row.created_at,
	updatedAt: row.updated_at,
});

export const toCustomerSummary = (
	customer: TMarketplaceCustomer,
): TMarketplaceCustomerSummary => ({
	id: customer.id,
	email: customer.email,
	name: customer.name,
	status: customer.status,
	emailVerifiedAt: customer.emailVerifiedAt,
	lastLoginAt: customer.lastLoginAt,
	createdAt: customer.createdAt,
	updatedAt: customer.updatedAt,
});
