import { A } from "@mobily/ts-belt";
import type { TPaymentEventOrigin } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import {
	paymentEventInputSchema,
	type TMarketplacePaymentEvent,
	type TPaymentEventInput,
} from "../schema/order";
import { changedRows, fromFlag, newId, toFlag } from "./shared";

type TPaymentEventRow = {
	id: string;
	order_number: string;
	transaction_id: string;
	transaction_status: string;
	fraud_status: string | null;
	status_code: string | null;
	gross_amount: string | null;
	payment_type: string | null;
	origin: TPaymentEventOrigin;
	signature_valid: number;
	raw_json: string;
	created_at: number;
};

const SQL = {
	INSERT:
		"INSERT OR IGNORE INTO mp_payment_events (id, order_number, transaction_id, transaction_status, fraud_status, status_code, gross_amount, payment_type, origin, signature_valid, raw_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
	BY_ORDER:
		"SELECT * FROM mp_payment_events WHERE order_number = ? ORDER BY created_at, rowid",
} as const;

const toPaymentEvent = (row: TPaymentEventRow): TMarketplacePaymentEvent => ({
	id: row.id,
	orderNumber: row.order_number,
	transactionId: row.transaction_id,
	transactionStatus: row.transaction_status,
	fraudStatus: row.fraud_status,
	statusCode: row.status_code,
	grossAmount: row.gross_amount,
	paymentType: row.payment_type,
	origin: row.origin,
	signatureValid: fromFlag(row.signature_valid),
	rawJson: row.raw_json,
	createdAt: row.created_at,
});

export const recordPaymentEvent = async (
	db: TMarketplaceDatabase,
	values: TPaymentEventInput,
	now: number,
): Promise<boolean> => {
	const input = paymentEventInputSchema.parse(values);
	const result = await db
		.prepare(SQL.INSERT)
		.bind(
			newId(),
			input.orderNumber,
			input.transactionId,
			input.transactionStatus,
			input.fraudStatus,
			input.statusCode,
			input.grossAmount,
			input.paymentType,
			input.origin,
			toFlag(input.signatureValid),
			JSON.stringify(input.raw ?? null),
			now,
		)
		.run();
	return changedRows(result) > 0;
};

export const listPaymentEvents = async (
	db: TMarketplaceDatabase,
	orderNumber: string,
): Promise<TMarketplacePaymentEvent[]> => {
	const rows = await db
		.prepare(SQL.BY_ORDER)
		.bind(orderNumber)
		.all<TPaymentEventRow>();
	return [...A.map(rows.results, toPaymentEvent)];
};
