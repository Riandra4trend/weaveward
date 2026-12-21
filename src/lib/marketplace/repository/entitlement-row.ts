import type { TEntitlementKind, TEntitlementStatus } from "../constants";
import type { TMarketplaceEntitlement } from "../schema/fulfilment";
import { placeholders } from "./shared";

export type TEntitlementRow = {
	id: string;
	customer_id: string | null;
	email: string;
	order_item_id: string;
	product_id: string;
	kind: TEntitlementKind;
	status: TEntitlementStatus;
	granted_at: number | null;
	revoked_at: number | null;
	revoke_reason: string | null;
	created_at: number;
	updated_at: number;
};

export const ENTITLEMENT_SQL = {
	INSERT:
		"INSERT OR IGNORE INTO mp_entitlements (id, customer_id, email, order_item_id, product_id, kind, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
	BY_ID: "SELECT * FROM mp_entitlements WHERE id = ?",
	BY_ORDER_ITEMS: (count: number): string =>
		`SELECT * FROM mp_entitlements WHERE order_item_id IN (${placeholders(count)}) ORDER BY created_at, order_item_id, kind`,
	BY_ORDER:
		"SELECT e.* FROM mp_entitlements e JOIN mp_order_items i ON i.id = e.order_item_id WHERE i.order_id = ? ORDER BY e.created_at, e.order_item_id, e.kind",
	BY_CUSTOMER:
		"SELECT * FROM mp_entitlements WHERE customer_id = ? ORDER BY created_at DESC, kind",
	GRANT:
		"UPDATE mp_entitlements SET status = ?, granted_at = ?, revoked_at = NULL, revoke_reason = NULL, updated_at = ? WHERE id = ?",
	REVOKE:
		"UPDATE mp_entitlements SET status = ?, revoked_at = ?, revoke_reason = ?, updated_at = ? WHERE id = ?",
	REVOKE_ORDER:
		"UPDATE mp_entitlements SET status = ?, revoked_at = ?, revoke_reason = ?, updated_at = ? WHERE status <> ? AND order_item_id IN (SELECT id FROM mp_order_items WHERE order_id = ?)",
	COUNT_GRANTED:
		"SELECT COUNT(*) AS total FROM mp_entitlements WHERE customer_id = ? AND product_id = ? AND kind = ? AND status = ?",
	CLAIM:
		"UPDATE mp_entitlements SET customer_id = ?, updated_at = ? WHERE customer_id IS NULL AND email = ?",
} as const;

export const toEntitlement = (
	row: TEntitlementRow,
): TMarketplaceEntitlement => ({
	id: row.id,
	customerId: row.customer_id,
	email: row.email,
	orderItemId: row.order_item_id,
	productId: row.product_id,
	kind: row.kind,
	status: row.status,
	grantedAt: row.granted_at,
	revokedAt: row.revoked_at,
	revokeReason: row.revoke_reason,
	createdAt: row.created_at,
	updatedAt: row.updated_at,
});
