import { A } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import type { TCustomerStatus } from "../constants";
import type {
	TMarketplaceDatabase,
	TMarketplaceBinding,
} from "../database/types";
import { marketplaceConflict, marketplaceNotFound } from "../errors";
import {
	customerInputSchema,
	customerListQuerySchema,
	customerProfileSchema,
	customerStatusSchema,
	type TCustomerInputValues,
	type TCustomerListQueryInput,
	type TCustomerPage,
	type TCustomerProfile,
	type TMarketplaceCustomer,
	type TMarketplaceCustomerSummary,
} from "../schema/account";
import {
	changedRows,
	containsPattern,
	isUniqueViolation,
	LIKE_ESCAPE_CLAUSE,
	newId,
	pageOffset,
	type TCountRow,
} from "./shared";
import {
	type TCustomerRow,
	toCustomer,
	toCustomerSummary,
} from "./customer-row";

const LIST_WHERE = `(? = '' OR email LIKE ? ${LIKE_ESCAPE_CLAUSE} OR name LIKE ? ${LIKE_ESCAPE_CLAUSE}) AND (? IS NULL OR status = ?)`;

const SQL = {
	BY_ID: "SELECT * FROM mp_customers WHERE id = ?",
	BY_EMAIL: "SELECT * FROM mp_customers WHERE email = ?",
	INSERT:
		"INSERT INTO mp_customers (id, email, name, password_hash, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)",
	UPDATE_PROFILE:
		"UPDATE mp_customers SET name = ?, updated_at = ? WHERE id = ?",
	UPDATE_PASSWORD:
		"UPDATE mp_customers SET password_hash = ?, updated_at = ? WHERE id = ?",
	MARK_VERIFIED:
		"UPDATE mp_customers SET updated_at = CASE WHEN email_verified_at IS NULL THEN ? ELSE updated_at END, email_verified_at = COALESCE(email_verified_at, ?) WHERE id = ?",
	RECORD_LOGIN:
		"UPDATE mp_customers SET last_login_at = ?, updated_at = ? WHERE id = ?",
	SET_STATUS: "UPDATE mp_customers SET status = ?, updated_at = ? WHERE id = ?",
	COUNT: `SELECT COUNT(*) AS total FROM mp_customers WHERE ${LIST_WHERE}`,
	LIST: `SELECT * FROM mp_customers WHERE ${LIST_WHERE} ORDER BY created_at DESC, id LIMIT ? OFFSET ?`,
} as const;

const rethrowConflict = (error: unknown): never => {
	if (isUniqueViolation(error)) {
		throw marketplaceConflict(MARKETPLACE_MESSAGE.ERROR.EMAIL_IN_USE);
	}
	throw error;
};

export const getCustomerById = async (
	db: TMarketplaceDatabase,
	id: string,
): Promise<TMarketplaceCustomer | null> => {
	const row = await db.prepare(SQL.BY_ID).bind(id).first<TCustomerRow>();
	return row ? toCustomer(row) : null;
};

export const getCustomerByEmail = async (
	db: TMarketplaceDatabase,
	email: string,
): Promise<TMarketplaceCustomer | null> => {
	const row = await db.prepare(SQL.BY_EMAIL).bind(email).first<TCustomerRow>();
	return row ? toCustomer(row) : null;
};

export const requireCustomer = async (
	db: TMarketplaceDatabase,
	id: string,
): Promise<TMarketplaceCustomer> => {
	const customer = await getCustomerById(db, id);
	if (!customer) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.CUSTOMER_NOT_FOUND);
	}
	return customer;
};

export const createCustomer = async (
	db: TMarketplaceDatabase,
	values: TCustomerInputValues,
	now: number,
): Promise<TMarketplaceCustomer> => {
	const input = customerInputSchema.parse(values);
	const id = newId();
	await db
		.prepare(SQL.INSERT)
		.bind(id, input.email, input.name, input.passwordHash, now, now)
		.run()
		.catch(rethrowConflict);
	return requireCustomer(db, id);
};

const updateCustomer = async (
	db: TMarketplaceDatabase,
	id: string,
	sql: string,
	values: TMarketplaceBinding[],
): Promise<TMarketplaceCustomer> => {
	const result = await db
		.prepare(sql)
		.bind(...values, id)
		.run();
	if (changedRows(result) === 0) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.CUSTOMER_NOT_FOUND);
	}
	return requireCustomer(db, id);
};

export const updateCustomerProfile = (
	db: TMarketplaceDatabase,
	id: string,
	values: TCustomerProfile,
	now: number,
): Promise<TMarketplaceCustomer> =>
	updateCustomer(db, id, SQL.UPDATE_PROFILE, [
		customerProfileSchema.parse(values).name,
		now,
	]);

export const updateCustomerPassword = (
	db: TMarketplaceDatabase,
	id: string,
	passwordHash: string,
	now: number,
): Promise<TMarketplaceCustomer> =>
	updateCustomer(db, id, SQL.UPDATE_PASSWORD, [
		customerInputSchema.shape.passwordHash.parse(passwordHash),
		now,
	]);

export const markCustomerVerified = (
	db: TMarketplaceDatabase,
	id: string,
	now: number,
): Promise<TMarketplaceCustomer> =>
	updateCustomer(db, id, SQL.MARK_VERIFIED, [now, now]);

export const recordCustomerLogin = (
	db: TMarketplaceDatabase,
	id: string,
	now: number,
): Promise<TMarketplaceCustomer> =>
	updateCustomer(db, id, SQL.RECORD_LOGIN, [now, now]);

export const setCustomerStatus = (
	db: TMarketplaceDatabase,
	id: string,
	status: TCustomerStatus,
	now: number,
): Promise<TMarketplaceCustomer> =>
	updateCustomer(db, id, SQL.SET_STATUS, [
		customerStatusSchema.parse(status),
		now,
	]);

export const listCustomers = async (
	db: TMarketplaceDatabase,
	input: TCustomerListQueryInput,
): Promise<TCustomerPage> => {
	const query = customerListQuerySchema.parse(input);
	const pattern = containsPattern(query.search);
	const status = query.status ?? null;
	const filters = [query.search, pattern, pattern, status, status];
	const count = await db
		.prepare(SQL.COUNT)
		.bind(...filters)
		.first<TCountRow>();
	const rows = await db
		.prepare(SQL.LIST)
		.bind(...filters, query.pageSize, pageOffset(query.page, query.pageSize))
		.all<TCustomerRow>();
	return {
		items: [
			...A.map(
				rows.results,
				(row: TCustomerRow): TMarketplaceCustomerSummary =>
					toCustomerSummary(toCustomer(row)),
			),
		],
		total: count?.total ?? 0,
		page: query.page,
		pageSize: query.pageSize,
	};
};
