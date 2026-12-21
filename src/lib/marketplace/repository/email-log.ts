import { A } from "@mobily/ts-belt";
import type { TEmailStatus, TEmailTemplate } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import {
	emailLogInputSchema,
	emailLogListQuerySchema,
	type TEmailLogInput,
	type TEmailLogListQueryInput,
	type TEmailLogPage,
	type TMarketplaceEmailLog,
} from "../schema/fulfilment";
import { newId, pageOffset, type TCountRow } from "./shared";

type TEmailLogRow = {
	id: string;
	recipient: string;
	template: TEmailTemplate;
	subject: string;
	status: TEmailStatus;
	provider_id: string | null;
	error: string | null;
	order_id: string | null;
	customer_id: string | null;
	delivery_id: string | null;
	attachment_count: number;
	attachment_bytes: number;
	created_at: number;
};

const FILTER = "(? IS NULL OR order_id = ?) AND (? IS NULL OR delivery_id = ?)";

const SQL = {
	INSERT:
		"INSERT INTO mp_email_log (id, recipient, template, subject, status, provider_id, error, order_id, customer_id, delivery_id, attachment_count, attachment_bytes, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
	COUNT: `SELECT COUNT(*) AS total FROM mp_email_log WHERE ${FILTER}`,
	PAGE: `SELECT * FROM mp_email_log WHERE ${FILTER} ORDER BY created_at DESC, id LIMIT ? OFFSET ?`,
} as const;

const toEmailLog = (row: TEmailLogRow): TMarketplaceEmailLog => ({
	id: row.id,
	recipient: row.recipient,
	template: row.template,
	subject: row.subject,
	status: row.status,
	providerId: row.provider_id,
	error: row.error,
	orderId: row.order_id,
	customerId: row.customer_id,
	deliveryId: row.delivery_id,
	attachmentCount: row.attachment_count,
	attachmentBytes: row.attachment_bytes,
	createdAt: row.created_at,
});

export const logEmail = async (
	db: TMarketplaceDatabase,
	values: TEmailLogInput,
	now: number,
): Promise<TMarketplaceEmailLog> => {
	const input = emailLogInputSchema.parse(values);
	const entry: TMarketplaceEmailLog = { id: newId(), ...input, createdAt: now };
	await db
		.prepare(SQL.INSERT)
		.bind(
			entry.id,
			entry.recipient,
			entry.template,
			entry.subject,
			entry.status,
			entry.providerId,
			entry.error,
			entry.orderId,
			entry.customerId,
			entry.deliveryId,
			entry.attachmentCount,
			entry.attachmentBytes,
			entry.createdAt,
		)
		.run();
	return entry;
};

export const listEmailLog = async (
	db: TMarketplaceDatabase,
	values: TEmailLogListQueryInput,
): Promise<TEmailLogPage> => {
	const query = emailLogListQuerySchema.parse(values);
	const orderId = query.orderId ?? null;
	const deliveryId = query.deliveryId ?? null;
	const filters = [orderId, orderId, deliveryId, deliveryId];
	const count = await db
		.prepare(SQL.COUNT)
		.bind(...filters)
		.first<TCountRow>();
	const rows = await db
		.prepare(SQL.PAGE)
		.bind(...filters, query.pageSize, pageOffset(query.page, query.pageSize))
		.all<TEmailLogRow>();
	return {
		items: [...A.map(rows.results, toEmailLog)],
		total: count?.total ?? 0,
		page: query.page,
		pageSize: query.pageSize,
	};
};
