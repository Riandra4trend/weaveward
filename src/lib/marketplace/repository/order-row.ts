import { A } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import type { TLicenseTier, TOrderStatus, TPurchaseOption } from "../constants";
import type {
	TMarketplaceBinding,
	TMarketplaceDatabase,
	TMarketplaceStatement,
} from "../database/types";
import { marketplaceConflict } from "../errors";
import type {
	TMarketplaceOrder,
	TMarketplaceOrderItem,
	TOrderInput,
	TOrderItemInput,
	TOrderPaymentUpdate,
} from "../schema/order";
import { isUniqueViolation, LIKE_ESCAPE_CLAUSE, newId } from "./shared";

export type TOrderRow = {
	id: string;
	order_number: string;
	customer_id: string | null;
	email: string;
	status: TOrderStatus;
	subtotal_idr: number;
	discount_idr: number;
	total_idr: number;
	discount_code: string | null;
	payment_type: string | null;
	midtrans_transaction_id: string | null;
	midtrans_transaction_status: string | null;
	midtrans_fraud_status: string | null;
	midtrans_snap_token: string | null;
	midtrans_redirect_url: string | null;
	paid_at: number | null;
	created_at: number;
	updated_at: number;
};

export type TOrderItemRow = {
	id: string;
	order_id: string;
	product_id: string;
	product_slug: string;
	product_name: string;
	option: TPurchaseOption;
	license_tier: TLicenseTier;
	license_name: string;
	multiplier_bp: number;
	base_price_idr: number;
	unit_price_idr: number;
	quantity: number;
	line_total_idr: number;
	created_at: number;
};

const LIST_WHERE = `(? = '' OR order_number LIKE ? ${LIKE_ESCAPE_CLAUSE} OR email LIKE ? ${LIKE_ESCAPE_CLAUSE}) AND (? IS NULL OR status = ?)`;

export const ORDER_SQL = {
	INSERT:
		"INSERT INTO mp_orders (id, order_number, customer_id, email, subtotal_idr, discount_idr, total_idr, discount_code, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
	INSERT_ITEM:
		"INSERT INTO mp_order_items (id, order_id, product_id, product_slug, product_name, option, license_tier, license_name, multiplier_bp, base_price_idr, unit_price_idr, quantity, line_total_idr, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
	BY_ID: "SELECT * FROM mp_orders WHERE id = ?",
	BY_NUMBER: "SELECT * FROM mp_orders WHERE order_number = ?",
	ITEMS:
		"SELECT * FROM mp_order_items WHERE order_id = ? ORDER BY created_at, id",
	BY_CUSTOMER:
		"SELECT * FROM mp_orders WHERE customer_id = ? ORDER BY created_at DESC, order_number DESC",
	COUNT: `SELECT COUNT(*) AS total FROM mp_orders WHERE ${LIST_WHERE}`,
	PAGE: `SELECT * FROM mp_orders WHERE ${LIST_WHERE} ORDER BY created_at DESC, order_number DESC LIMIT ? OFFSET ?`,
	PAYMENT:
		"UPDATE mp_orders SET status = ?, payment_type = COALESCE(?, payment_type), midtrans_transaction_id = COALESCE(?, midtrans_transaction_id), midtrans_transaction_status = COALESCE(?, midtrans_transaction_status), midtrans_fraud_status = COALESCE(?, midtrans_fraud_status), paid_at = COALESCE(?, paid_at), updated_at = ? WHERE order_number = ? AND status = ?",
	SNAP: "UPDATE mp_orders SET midtrans_snap_token = ?, midtrans_redirect_url = ?, updated_at = ? WHERE order_number = ?",
	CLAIM:
		"UPDATE mp_orders SET customer_id = ?, updated_at = ? WHERE customer_id IS NULL AND email = ?",
} as const;

export const hasConsistentTotals = (input: TOrderInput): boolean =>
	A.reduce(
		input.items,
		0,
		(sum: number, item: TOrderItemInput): number => sum + item.lineTotalIdr,
	) === input.subtotalIdr &&
	input.totalIdr === input.subtotalIdr - input.discountIdr;

const orderWriteValues = (input: TOrderInput): TMarketplaceBinding[] => [
	input.orderNumber,
	input.customerId,
	input.email,
	input.subtotalIdr,
	input.discountIdr,
	input.totalIdr,
	input.discountCode,
];

export const orderPaymentValues = (
	update: TOrderPaymentUpdate,
): TMarketplaceBinding[] => [
	update.status,
	update.paymentType,
	update.transactionId,
	update.transactionStatus,
	update.fraudStatus,
	update.paidAt,
];

const orderItemWriteValues = (item: TOrderItemInput): TMarketplaceBinding[] => [
	item.productId,
	item.productSlug,
	item.productName,
	item.option,
	item.licenseTier,
	item.licenseName,
	item.multiplierBp,
	item.basePriceIdr,
	item.unitPriceIdr,
	item.quantity,
	item.lineTotalIdr,
];

export const orderInsertStatements = (
	db: TMarketplaceDatabase,
	input: TOrderInput,
	now: number,
): TMarketplaceStatement[] => {
	const orderId = newId();
	return [
		db
			.prepare(ORDER_SQL.INSERT)
			.bind(orderId, ...orderWriteValues(input), now, now),
		...A.map(
			input.items,
			(item: TOrderItemInput): TMarketplaceStatement =>
				db
					.prepare(ORDER_SQL.INSERT_ITEM)
					.bind(newId(), orderId, ...orderItemWriteValues(item), now),
		),
	];
};

export const rethrowOrderConflict = (error: unknown): never => {
	if (isUniqueViolation(error)) {
		throw marketplaceConflict(MARKETPLACE_MESSAGE.ERROR.ORDER_CONFLICT);
	}
	throw error;
};

export const toOrder = (row: TOrderRow): TMarketplaceOrder => ({
	id: row.id,
	orderNumber: row.order_number,
	customerId: row.customer_id,
	email: row.email,
	status: row.status,
	subtotalIdr: row.subtotal_idr,
	discountIdr: row.discount_idr,
	totalIdr: row.total_idr,
	discountCode: row.discount_code,
	paymentType: row.payment_type,
	midtransTransactionId: row.midtrans_transaction_id,
	midtransTransactionStatus: row.midtrans_transaction_status,
	midtransFraudStatus: row.midtrans_fraud_status,
	midtransSnapToken: row.midtrans_snap_token,
	midtransRedirectUrl: row.midtrans_redirect_url,
	paidAt: row.paid_at,
	createdAt: row.created_at,
	updatedAt: row.updated_at,
});

export const toOrderItem = (row: TOrderItemRow): TMarketplaceOrderItem => ({
	id: row.id,
	orderId: row.order_id,
	productId: row.product_id,
	productSlug: row.product_slug,
	productName: row.product_name,
	option: row.option,
	licenseTier: row.license_tier,
	licenseName: row.license_name,
	multiplierBp: row.multiplier_bp,
	basePriceIdr: row.base_price_idr,
	unitPriceIdr: row.unit_price_idr,
	quantity: row.quantity,
	lineTotalIdr: row.line_total_idr,
	createdAt: row.created_at,
});
