import { A } from "@mobily/ts-belt";
import { z } from "zod";
import {
	DELIVERY_KIND,
	DELIVERY_STATUS,
	EMAIL_STATUS,
	EMAIL_TEMPLATE,
	type TEmailStatus,
	type TEmailTemplate,
} from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { type TDeliveryRow, toDelivery } from "../repository/delivery-row";
import { pageOffset, type TCountRow } from "../repository/shared";
import type {
	TMarketplaceDelivery,
	TMarketplaceEmailLog,
} from "../schema/fulfilment";
import { ADMIN_PAGING } from "./constants";

const pageSchema = z.coerce
	.number()
	.int()
	.min(1)
	.catch(ADMIN_PAGING.FIRST_PAGE)
	.default(ADMIN_PAGING.FIRST_PAGE);

export const adminDeliveryQuerySchema = z.object({
	status: z.enum(DELIVERY_STATUS).optional().catch(undefined),
	kind: z.enum(DELIVERY_KIND).optional().catch(undefined),
	page: pageSchema,
});

export type TAdminDeliveryQueryInput = z.input<typeof adminDeliveryQuerySchema>;

export const adminEmailQuerySchema = z.object({
	status: z.enum(EMAIL_STATUS).optional().catch(undefined),
	template: z.enum(EMAIL_TEMPLATE).optional().catch(undefined),
	page: pageSchema,
});

export type TAdminEmailQueryInput = z.input<typeof adminEmailQuerySchema>;

export type TAdminDelivery = TMarketplaceDelivery & {
	orderNumber: string | null;
	recipient: string | null;
};

export type TAdminPage<T> = {
	items: T[];
	total: number;
	page: number;
	pageSize: number;
};

type TAdminDeliveryRow = TDeliveryRow & {
	order_number: string | null;
	recipient: string | null;
};

type TEmailRow = {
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

const DELIVERY_FILTER =
	"(? IS NULL OR d.status = ?) AND (? IS NULL OR d.kind = ?)";
const EMAIL_FILTER =
	"(? IS NULL OR status = ?) AND (? IS NULL OR template = ?)";

const SQL = {
	DELIVERY_COUNT: `SELECT COUNT(*) AS total FROM mp_deliveries d WHERE ${DELIVERY_FILTER}`,
	DELIVERY_PAGE: `SELECT d.*, o.order_number AS order_number, COALESCE(e.email, o.email) AS recipient FROM mp_deliveries d LEFT JOIN mp_entitlements e ON e.id = d.entitlement_id LEFT JOIN mp_order_items i ON i.id = e.order_item_id LEFT JOIN mp_orders o ON o.id = COALESCE(d.order_id, i.order_id) WHERE ${DELIVERY_FILTER} ORDER BY d.updated_at DESC, d.created_at DESC, d.id LIMIT ? OFFSET ?`,
	EMAIL_COUNT: `SELECT COUNT(*) AS total FROM mp_email_log WHERE ${EMAIL_FILTER}`,
	EMAIL_PAGE: `SELECT * FROM mp_email_log WHERE ${EMAIL_FILTER} ORDER BY created_at DESC, id LIMIT ? OFFSET ?`,
} as const;

const toEmail = (row: TEmailRow): TMarketplaceEmailLog => ({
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

const paged = async <TRow, T>(
	db: TMarketplaceDatabase,
	countSql: string,
	pageSql: string,
	filters: (string | null)[],
	page: number,
	map: (row: TRow) => T,
): Promise<TAdminPage<T>> => {
	const count = await db
		.prepare(countSql)
		.bind(...filters)
		.first<TCountRow>();
	const rows = await db
		.prepare(pageSql)
		.bind(
			...filters,
			ADMIN_PAGING.PAGE_SIZE,
			pageOffset(page, ADMIN_PAGING.PAGE_SIZE),
		)
		.all<TRow>();
	return {
		items: [...A.map(rows.results, map)],
		total: count?.total ?? 0,
		page,
		pageSize: ADMIN_PAGING.PAGE_SIZE,
	};
};

export const listAdminDeliveries = (
	db: TMarketplaceDatabase,
	input: TAdminDeliveryQueryInput,
): Promise<TAdminPage<TAdminDelivery>> => {
	const query = adminDeliveryQuerySchema.parse(input);
	const status = query.status ?? null;
	const kind = query.kind ?? null;
	return paged(
		db,
		SQL.DELIVERY_COUNT,
		SQL.DELIVERY_PAGE,
		[status, status, kind, kind],
		query.page,
		(row: TAdminDeliveryRow): TAdminDelivery => ({
			...toDelivery(row),
			orderNumber: row.order_number,
			recipient: row.recipient,
		}),
	);
};

export const listAdminEmails = (
	db: TMarketplaceDatabase,
	input: TAdminEmailQueryInput,
): Promise<TAdminPage<TMarketplaceEmailLog>> => {
	const query = adminEmailQuerySchema.parse(input);
	const status = query.status ?? null;
	const template = query.template ?? null;
	return paged(
		db,
		SQL.EMAIL_COUNT,
		SQL.EMAIL_PAGE,
		[status, status, template, template],
		query.page,
		toEmail,
	);
};
