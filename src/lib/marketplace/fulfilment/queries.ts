import {
	DELIVERY_CHANNEL,
	DELIVERY_KIND,
	DELIVERY_STATUS,
	EMAIL_STATUS,
	ENTITLEMENT_STATUS,
	type TDeliveryKind,
	type TEmailTemplate,
} from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { changedRows, newId, type TCountRow } from "../repository/shared";

export type TReleaseRecipient = {
	email: string;
	customer_id: string | null;
	name: string | null;
};

type TOrderIdRow = { order_id: string };

const SQL = {
	ORDER_DELIVERY: `INSERT INTO mp_deliveries (id, entitlement_id, order_id, channel, kind, status, attempts, created_at, updated_at) SELECT ?, NULL, ?, ?, ?, ?, 0, ?, ? WHERE NOT EXISTS (SELECT 1 FROM mp_deliveries WHERE order_id = ? AND entitlement_id IS NULL AND (kind = ?) = (? = ?))`,
	ENTITLEMENT_DELIVERY:
		"INSERT INTO mp_deliveries (id, entitlement_id, order_id, channel, kind, status, attempts, created_at, updated_at) SELECT ?, ?, NULL, ?, ?, ?, 0, ?, ? WHERE NOT EXISTS (SELECT 1 FROM mp_deliveries WHERE entitlement_id = ? AND channel = ?)",
	EMAIL_SENT_COUNT:
		"SELECT COUNT(*) AS total FROM mp_email_log WHERE order_id = ? AND template = ? AND status = ?",
	ORDER_OF_ITEM: "SELECT order_id FROM mp_order_items WHERE id = ?",
	RELEASE_RECIPIENTS:
		"SELECT e.email AS email, MAX(e.customer_id) AS customer_id, MAX(c.name) AS name FROM mp_entitlements e LEFT JOIN mp_customers c ON c.id = e.customer_id LEFT JOIN mp_customer_preferences p ON p.customer_id = e.customer_id WHERE e.product_id = ? AND e.status = ? GROUP BY e.email HAVING MIN(COALESCE(p.product_updates, 1)) = 1 ORDER BY e.email",
} as const;

export const ensureOrderDelivery = async (
	db: TMarketplaceDatabase,
	orderId: string,
	kind: TDeliveryKind,
	now: number,
): Promise<boolean> => {
	const result = await db
		.prepare(SQL.ORDER_DELIVERY)
		.bind(
			newId(),
			orderId,
			DELIVERY_CHANNEL.EMAIL,
			kind,
			DELIVERY_STATUS.PENDING,
			now,
			now,
			orderId,
			DELIVERY_KIND.RECEIPT,
			kind,
			DELIVERY_KIND.RECEIPT,
		)
		.run();
	return changedRows(result) > 0;
};

export const ensureEntitlementDelivery = async (
	db: TMarketplaceDatabase,
	entitlementId: string,
	kind: TDeliveryKind,
	now: number,
): Promise<boolean> => {
	const result = await db
		.prepare(SQL.ENTITLEMENT_DELIVERY)
		.bind(
			newId(),
			entitlementId,
			DELIVERY_CHANNEL.DOWNLOAD,
			kind,
			DELIVERY_STATUS.PENDING,
			now,
			now,
			entitlementId,
			DELIVERY_CHANNEL.DOWNLOAD,
		)
		.run();
	return changedRows(result) > 0;
};

export const orderEmailSent = async (
	db: TMarketplaceDatabase,
	orderId: string,
	template: TEmailTemplate,
): Promise<boolean> => {
	const row = await db
		.prepare(SQL.EMAIL_SENT_COUNT)
		.bind(orderId, template, EMAIL_STATUS.SENT)
		.first<TCountRow>();
	return (row?.total ?? 0) > 0;
};

export const orderIdOfItem = async (
	db: TMarketplaceDatabase,
	orderItemId: string,
): Promise<string | null> => {
	const row = await db
		.prepare(SQL.ORDER_OF_ITEM)
		.bind(orderItemId)
		.first<TOrderIdRow>();
	return row?.order_id ?? null;
};

export const listReleaseRecipients = async (
	db: TMarketplaceDatabase,
	productId: string,
): Promise<TReleaseRecipient[]> => {
	const rows = await db
		.prepare(SQL.RELEASE_RECIPIENTS)
		.bind(productId, ENTITLEMENT_STATUS.GRANTED)
		.all<TReleaseRecipient>();
	return rows.results;
};
