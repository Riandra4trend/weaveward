import { A } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { DELIVERY_STATUS, type TDeliveryStatus } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceNotFound } from "../errors";
import {
	deliveryAttemptSchema,
	deliveryInputSchema,
	deliveryListQuerySchema,
	type TDeliveryAttempt,
	type TDeliveryInputValues,
	type TDeliveryListQueryInput,
	type TDeliveryPage,
	type TMarketplaceDelivery,
} from "../schema/fulfilment";
import { type TDeliveryRow, toDelivery } from "./delivery-row";
import {
	changedRows,
	newId,
	pageOffset,
	type TCountRow,
	toFlag,
} from "./shared";

const COMPLETED_STATUSES: readonly TDeliveryStatus[] = [
	DELIVERY_STATUS.SENT,
	DELIVERY_STATUS.SKIPPED,
];

const SQL = {
	INSERT:
		"INSERT INTO mp_deliveries (id, entitlement_id, order_id, channel, kind, status, attempts, completed_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?, ?)",
	BY_ID: "SELECT * FROM mp_deliveries WHERE id = ?",
	COUNT:
		"SELECT COUNT(*) AS total FROM mp_deliveries WHERE (? IS NULL OR status = ?)",
	PAGE: "SELECT * FROM mp_deliveries WHERE (? IS NULL OR status = ?) ORDER BY updated_at DESC, created_at DESC, id LIMIT ? OFFSET ?",
	BY_ORDER:
		"SELECT * FROM mp_deliveries WHERE order_id = ? OR entitlement_id IN (SELECT e.id FROM mp_entitlements e JOIN mp_order_items i ON i.id = e.order_item_id WHERE i.order_id = ?) ORDER BY created_at, id",
	RECORD_ATTEMPT:
		"UPDATE mp_deliveries SET attempts = attempts + 1, status = ?, last_error = ?, last_attempt_at = ?, completed_at = CASE WHEN ? = 1 THEN ? ELSE completed_at END, updated_at = ? WHERE id = ?",
	SET_STATUS:
		"UPDATE mp_deliveries SET status = ?, completed_at = CASE WHEN ? = 1 THEN ? ELSE completed_at END, updated_at = ? WHERE id = ?",
} as const;

const isCompleted = (status: TDeliveryStatus): boolean =>
	A.includes(COMPLETED_STATUSES, status);

export const getDelivery = async (
	db: TMarketplaceDatabase,
	id: string,
): Promise<TMarketplaceDelivery | null> => {
	const row = await db.prepare(SQL.BY_ID).bind(id).first<TDeliveryRow>();
	return row ? toDelivery(row) : null;
};

export const requireDelivery = async (
	db: TMarketplaceDatabase,
	id: string,
): Promise<TMarketplaceDelivery> => {
	const delivery = await getDelivery(db, id);
	if (!delivery) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.DELIVERY_NOT_FOUND);
	}
	return delivery;
};

export const createDelivery = async (
	db: TMarketplaceDatabase,
	values: TDeliveryInputValues,
	now: number,
): Promise<TMarketplaceDelivery> => {
	const input = deliveryInputSchema.parse(values);
	const id = newId();
	await db
		.prepare(SQL.INSERT)
		.bind(
			id,
			input.entitlementId,
			input.orderId,
			input.channel,
			input.kind,
			input.status,
			isCompleted(input.status) ? now : null,
			now,
			now,
		)
		.run();
	return requireDelivery(db, id);
};

export const listDeliveries = async (
	db: TMarketplaceDatabase,
	values: TDeliveryListQueryInput,
): Promise<TDeliveryPage> => {
	const query = deliveryListQuerySchema.parse(values);
	const status = query.status ?? null;
	const count = await db
		.prepare(SQL.COUNT)
		.bind(status, status)
		.first<TCountRow>();
	const rows = await db
		.prepare(SQL.PAGE)
		.bind(
			status,
			status,
			query.pageSize,
			pageOffset(query.page, query.pageSize),
		)
		.all<TDeliveryRow>();
	return {
		items: [...A.map(rows.results, toDelivery)],
		total: count?.total ?? 0,
		page: query.page,
		pageSize: query.pageSize,
	};
};

export const listOrderDeliveries = async (
	db: TMarketplaceDatabase,
	orderId: string,
): Promise<TMarketplaceDelivery[]> => {
	const rows = await db
		.prepare(SQL.BY_ORDER)
		.bind(orderId, orderId)
		.all<TDeliveryRow>();
	return [...A.map(rows.results, toDelivery)];
};

const requireChanged = async (
	db: TMarketplaceDatabase,
	id: string,
	changes: number,
): Promise<TMarketplaceDelivery> => {
	if (changes === 0) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.DELIVERY_NOT_FOUND);
	}
	return requireDelivery(db, id);
};

export const recordDeliveryAttempt = async (
	db: TMarketplaceDatabase,
	id: string,
	attempt: TDeliveryAttempt,
	now: number,
): Promise<TMarketplaceDelivery> => {
	const input = deliveryAttemptSchema.parse(attempt);
	const result = await db
		.prepare(SQL.RECORD_ATTEMPT)
		.bind(
			input.status,
			input.error,
			now,
			toFlag(isCompleted(input.status)),
			now,
			now,
			id,
		)
		.run();
	return requireChanged(db, id, changedRows(result));
};

export const setDeliveryStatus = async (
	db: TMarketplaceDatabase,
	id: string,
	status: TDeliveryStatus,
	now: number,
): Promise<TMarketplaceDelivery> => {
	const result = await db
		.prepare(SQL.SET_STATUS)
		.bind(status, toFlag(isCompleted(status)), now, now, id)
		.run();
	return requireChanged(db, id, changedRows(result));
};
