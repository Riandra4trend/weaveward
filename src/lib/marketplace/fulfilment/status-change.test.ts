import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import {
	DELIVERY_KIND,
	EMAIL_TEMPLATE,
	ENTITLEMENT_STATUS,
	ORDER_STATUS,
	PURCHASE_OPTION,
} from "../constants";
import type { TMarketplaceEmail } from "../email/types";
import { listOrderDeliveries } from "../repository/deliveries";
import { listOrderEntitlements } from "../repository/entitlements";
import { updateOrderPayment } from "../repository/orders";
import type {
	TMarketplaceDelivery,
	TMarketplaceEntitlement,
} from "../schema/fulfilment";
import type { TOrderPaymentUpdate } from "../schema/order";
import { TEST_NOW } from "../test-database";
import { retryOrderDelivery } from "./retry";
import { handleStatusChange } from "./status-change";
import { paidOrderScenario, SMALL_FILES } from "./test-scenarios";

const closed = (
	status: TOrderPaymentUpdate["status"],
	transactionStatus: string,
): TOrderPaymentUpdate => ({
	status,
	paymentType: null,
	transactionId: null,
	transactionStatus,
	fraudStatus: null,
	paidAt: null,
});

describe("order status changes", (): void => {
	it("re-sends a delivered file email with a fresh idempotency key", async (): Promise<void> => {
		const { db, mailer, order, deps } = await paidOrderScenario(
			SMALL_FILES,
			PURCHASE_OPTION.BUNDLE,
			true,
		);
		await handleStatusChange(deps, order.id, ORDER_STATUS.PENDING, TEST_NOW);
		const bundle = A.find(
			await listOrderDeliveries(db, order.id),
			(value: TMarketplaceDelivery): boolean =>
				value.kind === DELIVERY_KIND.BUNDLE,
		);
		const retried = await retryOrderDelivery(
			deps,
			bundle?.id ?? "",
			TEST_NOW + 10,
		);
		expect(retried.attempts).toBe(2);
		expect(mailer.sent).toHaveLength(3);
		expect(mailer.sent[2]?.idempotencyKey).not.toBe(
			mailer.sent[1]?.idempotencyKey,
		);
	});

	it("emails a failed payment once", async (): Promise<void> => {
		const { db, mailer, order, deps } = await paidOrderScenario(
			SMALL_FILES,
			PURCHASE_OPTION.DESIGN,
			false,
		);
		await updateOrderPayment(
			db,
			order.orderNumber,
			ORDER_STATUS.PENDING,
			closed(ORDER_STATUS.FAILED, "deny"),
			TEST_NOW,
		);
		await handleStatusChange(deps, order.id, ORDER_STATUS.PENDING, TEST_NOW);
		await handleStatusChange(
			deps,
			order.id,
			ORDER_STATUS.PENDING,
			TEST_NOW + 1,
		);
		expect(
			A.map(mailer.sent, (email: TMarketplaceEmail): string => email.template),
		).toEqual([EMAIL_TEMPLATE.PAYMENT_FAILED]);
	});

	it("revokes entitlements when a paid order is refunded", async (): Promise<void> => {
		const { db, order, deps } = await paidOrderScenario(
			SMALL_FILES,
			PURCHASE_OPTION.BUNDLE,
			true,
		);
		await handleStatusChange(deps, order.id, ORDER_STATUS.PENDING, TEST_NOW);
		await updateOrderPayment(
			db,
			order.orderNumber,
			ORDER_STATUS.PAID,
			closed(ORDER_STATUS.REFUNDED, "refund"),
			TEST_NOW + 5,
		);
		await handleStatusChange(deps, order.id, ORDER_STATUS.PAID, TEST_NOW + 5);
		expect(
			A.every(
				await listOrderEntitlements(db, order.id),
				(value: TMarketplaceEntitlement): boolean =>
					value.status === ENTITLEMENT_STATUS.REVOKED,
			),
		).toBe(true);
	});
});
