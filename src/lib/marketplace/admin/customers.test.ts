import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { HTTP_STATUS } from "@/shared/http";
import {
	CUSTOMER_STATUS,
	ENTITLEMENT_STATUS,
	ORDER_STATUS,
} from "../constants";
import { insertCustomer } from "../repository/fulfilment-fixtures";
import {
	createCustomerSession,
	getActiveSession,
} from "../repository/sessions";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import {
	DESIGN_LINE,
	fixtureOrder,
	fixtureProduct,
	markPaid,
} from "./admin-fixtures";
import {
	canGrantForOrder,
	ENTITLEMENT_ACTION,
	entitlementBelongsTo,
} from "./customer-access";
import {
	changeCustomerEntitlement,
	changeCustomerStatus,
	getAdminCustomer,
	signOutEverywhere,
} from "./customers";
import { refundOrder } from "./orders";

const MESSAGE = MARKETPLACE_MESSAGE.ADMIN_ERROR;
const HOUR = 3_600_000;

describe("admin customer access", (): void => {
	it("matches entitlements by customer id or unclaimed email", (): void => {
		const customer = { id: "c1", email: "buyer@example.com" };
		expect(
			entitlementBelongsTo(
				{ customerId: "c1", email: "x@example.com" },
				customer,
			),
		).toBe(true);
		expect(
			entitlementBelongsTo(
				{ customerId: null, email: "BUYER@example.com" },
				customer,
			),
		).toBe(true);
		expect(
			entitlementBelongsTo(
				{ customerId: "c2", email: "buyer@example.com" },
				customer,
			),
		).toBe(false);
		expect(canGrantForOrder(ORDER_STATUS.PAID)).toBe(true);
		expect(canGrantForOrder(ORDER_STATUS.REFUNDED)).toBe(false);
		expect(canGrantForOrder(ORDER_STATUS.PENDING)).toBe(false);
	});

	it("grants and revokes only the customer's own paid purchases", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const product = await fixtureProduct(db, "access", TEST_NOW);
		const ana = await insertCustomer(db, "ana@example.com");
		const budi = await insertCustomer(db, "budi@example.com");
		const order = await fixtureOrder(
			db,
			product,
			"WW-C1",
			"ana@example.com",
			ana,
			[DESIGN_LINE],
			TEST_NOW,
		);
		const [entitlement] = await markPaid(db, order, TEST_NOW);
		const id = entitlement?.id ?? "";
		const revoked = await changeCustomerEntitlement(
			db,
			ana,
			id,
			{ action: ENTITLEMENT_ACTION.REVOKE, reason: "" },
			TEST_NOW,
		);
		expect(revoked.status).toBe(ENTITLEMENT_STATUS.REVOKED);
		expect(revoked.revokeReason).toBe(MESSAGE.ENTITLEMENT_REVOKE_REASON);
		const granted = await changeCustomerEntitlement(
			db,
			ana,
			id,
			{ action: ENTITLEMENT_ACTION.GRANT, reason: "" },
			TEST_NOW,
		);
		expect(granted.status).toBe(ENTITLEMENT_STATUS.GRANTED);
		await expect(
			changeCustomerEntitlement(
				db,
				budi,
				id,
				{ action: ENTITLEMENT_ACTION.REVOKE, reason: "" },
				TEST_NOW,
			),
		).rejects.toMatchObject({
			status: HTTP_STATUS.CONFLICT,
			message: MESSAGE.ENTITLEMENT_NOT_CUSTOMER,
		});
		await refundOrder(db, order.orderNumber, "", TEST_NOW);
		await expect(
			changeCustomerEntitlement(
				db,
				ana,
				id,
				{ action: ENTITLEMENT_ACTION.GRANT, reason: "" },
				TEST_NOW,
			),
		).rejects.toMatchObject({
			status: HTTP_STATUS.CONFLICT,
			message: MESSAGE.ENTITLEMENT_ORDER_NOT_PAID,
		});
		const detail = await getAdminCustomer(db, ana, TEST_NOW);
		expect(
			A.map(detail.entitlements, (item): string => item.orderNumber),
		).toEqual(["WW-C1"]);
		expect(detail.entitlements[0]?.orderStatus).toBe(ORDER_STATUS.REFUNDED);
	});

	it("disabling a customer ends every session", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const id = await insertCustomer(db, "ses@example.com");
		await createCustomerSession(
			db,
			{ id: "s1", customerId: id, expiresAt: TEST_NOW + HOUR },
			TEST_NOW,
		);
		await createCustomerSession(
			db,
			{ id: "s2", customerId: id, expiresAt: TEST_NOW + HOUR },
			TEST_NOW,
		);
		await createCustomerSession(
			db,
			{ id: "old", customerId: id, expiresAt: TEST_NOW - HOUR },
			TEST_NOW - 2 * HOUR,
		);
		expect((await getAdminCustomer(db, id, TEST_NOW)).activeSessions).toBe(2);
		const disabled = await changeCustomerStatus(
			db,
			id,
			CUSTOMER_STATUS.DISABLED,
			TEST_NOW,
		);
		expect(disabled.status).toBe(CUSTOMER_STATUS.DISABLED);
		expect((await getAdminCustomer(db, id, TEST_NOW)).activeSessions).toBe(0);
		await changeCustomerStatus(db, id, CUSTOMER_STATUS.ACTIVE, TEST_NOW);
		await createCustomerSession(
			db,
			{ id: "s3", customerId: id, expiresAt: TEST_NOW + HOUR },
			TEST_NOW,
		);
		expect(await signOutEverywhere(db, id)).toBe(1);
		expect(await getActiveSession(db, "s3", TEST_NOW)).toBeNull();
	});
});
