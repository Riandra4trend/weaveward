import { A } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { ENTITLEMENT_STATUS, type TEntitlementKind } from "../constants";
import type {
	TMarketplaceDatabase,
	TMarketplaceStatement,
} from "../database/types";
import { marketplaceNotFound } from "../errors";
import {
	entitlementInputSchema,
	type TEntitlementInput,
	type TMarketplaceEntitlement,
} from "../schema/fulfilment";
import {
	ENTITLEMENT_SQL,
	type TEntitlementRow,
	toEntitlement,
} from "./entitlement-row";
import { changedRows, newId, type TCountRow } from "./shared";

const listByOrderItems = async (
	db: TMarketplaceDatabase,
	orderItemIds: readonly string[],
): Promise<TMarketplaceEntitlement[]> => {
	const ids = A.uniq(orderItemIds);
	const rows = await db
		.prepare(ENTITLEMENT_SQL.BY_ORDER_ITEMS(A.length(ids)))
		.bind(...ids)
		.all<TEntitlementRow>();
	return [...A.map(rows.results, toEntitlement)];
};

export const createEntitlements = async (
	db: TMarketplaceDatabase,
	values: TEntitlementInput[],
	now: number,
): Promise<TMarketplaceEntitlement[]> => {
	if (A.isEmpty(values)) {
		return [];
	}
	const inputs = A.map(
		values,
		(value: TEntitlementInput): TEntitlementInput =>
			entitlementInputSchema.parse(value),
	);
	await db.batch([
		...A.map(
			inputs,
			(input: TEntitlementInput): TMarketplaceStatement =>
				db
					.prepare(ENTITLEMENT_SQL.INSERT)
					.bind(
						newId(),
						input.customerId,
						input.email,
						input.orderItemId,
						input.productId,
						input.kind,
						ENTITLEMENT_STATUS.PENDING,
						now,
						now,
					),
		),
	]);
	return listByOrderItems(
		db,
		A.map(inputs, (input: TEntitlementInput): string => input.orderItemId),
	);
};

export const getEntitlement = async (
	db: TMarketplaceDatabase,
	id: string,
): Promise<TMarketplaceEntitlement | null> => {
	const row = await db
		.prepare(ENTITLEMENT_SQL.BY_ID)
		.bind(id)
		.first<TEntitlementRow>();
	return row ? toEntitlement(row) : null;
};

export const requireEntitlement = async (
	db: TMarketplaceDatabase,
	id: string,
): Promise<TMarketplaceEntitlement> => {
	const entitlement = await getEntitlement(db, id);
	if (!entitlement) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.ENTITLEMENT_NOT_FOUND);
	}
	return entitlement;
};

export const listOrderEntitlements = async (
	db: TMarketplaceDatabase,
	orderId: string,
): Promise<TMarketplaceEntitlement[]> => {
	const rows = await db
		.prepare(ENTITLEMENT_SQL.BY_ORDER)
		.bind(orderId)
		.all<TEntitlementRow>();
	return [...A.map(rows.results, toEntitlement)];
};

export const listCustomerEntitlements = async (
	db: TMarketplaceDatabase,
	customerId: string,
): Promise<TMarketplaceEntitlement[]> => {
	const rows = await db
		.prepare(ENTITLEMENT_SQL.BY_CUSTOMER)
		.bind(customerId)
		.all<TEntitlementRow>();
	return [...A.map(rows.results, toEntitlement)];
};

const updateEntitlement = async (
	db: TMarketplaceDatabase,
	id: string,
	statement: TMarketplaceStatement,
): Promise<TMarketplaceEntitlement> => {
	const result = await statement.run();
	if (changedRows(result) === 0) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.ENTITLEMENT_NOT_FOUND);
	}
	return requireEntitlement(db, id);
};

export const grantEntitlement = (
	db: TMarketplaceDatabase,
	id: string,
	now: number,
): Promise<TMarketplaceEntitlement> =>
	updateEntitlement(
		db,
		id,
		db
			.prepare(ENTITLEMENT_SQL.GRANT)
			.bind(ENTITLEMENT_STATUS.GRANTED, now, now, id),
	);

export const revokeEntitlement = (
	db: TMarketplaceDatabase,
	id: string,
	reason: string,
	now: number,
): Promise<TMarketplaceEntitlement> =>
	updateEntitlement(
		db,
		id,
		db
			.prepare(ENTITLEMENT_SQL.REVOKE)
			.bind(ENTITLEMENT_STATUS.REVOKED, now, reason, now, id),
	);

export const revokeOrderEntitlements = async (
	db: TMarketplaceDatabase,
	orderId: string,
	reason: string,
	now: number,
): Promise<number> => {
	const result = await db
		.prepare(ENTITLEMENT_SQL.REVOKE_ORDER)
		.bind(
			ENTITLEMENT_STATUS.REVOKED,
			now,
			reason,
			now,
			ENTITLEMENT_STATUS.REVOKED,
			orderId,
		)
		.run();
	return changedRows(result);
};

export const hasGrantedEntitlement = async (
	db: TMarketplaceDatabase,
	customerId: string,
	productId: string,
	kind: TEntitlementKind,
): Promise<boolean> => {
	const count = await db
		.prepare(ENTITLEMENT_SQL.COUNT_GRANTED)
		.bind(customerId, productId, kind, ENTITLEMENT_STATUS.GRANTED)
		.first<TCountRow>();
	return (count?.total ?? 0) > 0;
};

export const claimGuestEntitlements = async (
	db: TMarketplaceDatabase,
	email: string,
	customerId: string,
	now: number,
): Promise<number> => {
	const result = await db
		.prepare(ENTITLEMENT_SQL.CLAIM)
		.bind(customerId, now, email)
		.run();
	return changedRows(result);
};
