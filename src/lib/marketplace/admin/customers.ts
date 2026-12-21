import { A } from "@mobily/ts-belt";
import { logger } from "@/lib/logger";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	CUSTOMER_STATUS,
	MARKETPLACE_LOG_EVENT,
	type TCustomerStatus,
	type TOrderStatus,
} from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceConflict, marketplaceNotFound } from "../errors";
import { toCustomerSummary } from "../repository/customer-row";
import { requireCustomer, setCustomerStatus } from "../repository/customers";
import {
	grantEntitlement,
	revokeEntitlement,
} from "../repository/entitlements";
import {
	type TEntitlementRow,
	toEntitlement,
} from "../repository/entitlement-row";
import { listCustomerOrders } from "../repository/orders";
import { deleteCustomerSessions } from "../repository/sessions";
import type { TCountRow } from "../repository/shared";
import type { TMarketplaceCustomerSummary } from "../schema/account";
import {
	canGrantForOrder,
	ENTITLEMENT_ACTION,
	entitlementBelongsTo,
	type TAdminCustomerDetail,
	type TAdminEntitlement,
	type TEntitlementActionInput,
} from "./customer-access";

type TAdminEntitlementRow = TEntitlementRow & {
	product_name: string;
	product_slug: string;
	order_number: string;
	order_status: TOrderStatus;
};

const MESSAGE = MARKETPLACE_MESSAGE.ADMIN_ERROR;

const ENTITLEMENT_SELECT =
	"SELECT e.*, p.name AS product_name, p.slug AS product_slug, o.order_number AS order_number, o.status AS order_status FROM mp_entitlements e JOIN mp_products p ON p.id = e.product_id JOIN mp_order_items i ON i.id = e.order_item_id JOIN mp_orders o ON o.id = i.order_id";

const SQL = {
	ENTITLEMENTS: `${ENTITLEMENT_SELECT} WHERE e.customer_id = ? OR (e.customer_id IS NULL AND e.email = ?) ORDER BY e.created_at DESC, e.kind`,
	ENTITLEMENT: `${ENTITLEMENT_SELECT} WHERE e.id = ?`,
	ACTIVE_SESSIONS:
		"SELECT COUNT(*) AS total FROM mp_customer_sessions WHERE customer_id = ? AND expires_at > ?",
} as const;

const toAdminEntitlement = (row: TAdminEntitlementRow): TAdminEntitlement => ({
	...toEntitlement(row),
	productName: row.product_name,
	productSlug: row.product_slug,
	orderNumber: row.order_number,
	orderStatus: row.order_status,
});

const requireAdminEntitlement = async (
	db: TMarketplaceDatabase,
	id: string,
): Promise<TAdminEntitlement> => {
	const row = await db
		.prepare(SQL.ENTITLEMENT)
		.bind(id)
		.first<TAdminEntitlementRow>();
	if (!row) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.ENTITLEMENT_NOT_FOUND);
	}
	return toAdminEntitlement(row);
};

export const getAdminCustomer = async (
	db: TMarketplaceDatabase,
	id: string,
	now: number,
): Promise<TAdminCustomerDetail> => {
	const customer = toCustomerSummary(await requireCustomer(db, id));
	const entitlements = await db
		.prepare(SQL.ENTITLEMENTS)
		.bind(customer.id, customer.email)
		.all<TAdminEntitlementRow>();
	const sessions = await db
		.prepare(SQL.ACTIVE_SESSIONS)
		.bind(customer.id, now)
		.first<TCountRow>();
	return {
		customer,
		orders: await listCustomerOrders(db, customer.id),
		entitlements: [...A.map(entitlements.results, toAdminEntitlement)],
		activeSessions: sessions?.total ?? 0,
	};
};

export const changeCustomerStatus = async (
	db: TMarketplaceDatabase,
	id: string,
	status: TCustomerStatus,
	now: number,
): Promise<TMarketplaceCustomerSummary> => {
	await requireCustomer(db, id);
	await setCustomerStatus(db, id, status, now);
	if (status === CUSTOMER_STATUS.DISABLED) {
		await deleteCustomerSessions(db, id, null);
	}
	return toCustomerSummary(await requireCustomer(db, id));
};

export const signOutEverywhere = async (
	db: TMarketplaceDatabase,
	id: string,
): Promise<number> => {
	await requireCustomer(db, id);
	return deleteCustomerSessions(db, id, null);
};

export const changeCustomerEntitlement = async (
	db: TMarketplaceDatabase,
	customerId: string,
	entitlementId: string,
	input: TEntitlementActionInput,
	now: number,
): Promise<TAdminEntitlement> => {
	const customer = toCustomerSummary(await requireCustomer(db, customerId));
	const entitlement = await requireAdminEntitlement(db, entitlementId);
	if (!entitlementBelongsTo(entitlement, customer)) {
		throw marketplaceConflict(MESSAGE.ENTITLEMENT_NOT_CUSTOMER);
	}
	if (
		input.action === ENTITLEMENT_ACTION.GRANT &&
		!canGrantForOrder(entitlement.orderStatus)
	) {
		throw marketplaceConflict(MESSAGE.ENTITLEMENT_ORDER_NOT_PAID);
	}
	await (input.action === ENTITLEMENT_ACTION.GRANT
		? grantEntitlement(db, entitlement.id, now)
		: revokeEntitlement(
				db,
				entitlement.id,
				input.reason || MESSAGE.ENTITLEMENT_REVOKE_REASON,
				now,
			));
	logger.info(
		input.action === ENTITLEMENT_ACTION.GRANT
			? MARKETPLACE_LOG_EVENT.ENTITLEMENT_GRANTED
			: MARKETPLACE_LOG_EVENT.ENTITLEMENT_REVOKED,
		{ entitlementId: entitlement.id, customerId: customer.id },
	);
	return requireAdminEntitlement(db, entitlement.id);
};
