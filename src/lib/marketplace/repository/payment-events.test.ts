import { describe, expect, it } from "vitest";
import { PAYMENT_EVENT_ORIGIN } from "../constants";
import type { TPaymentEventInput } from "../schema/order";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import { listPaymentEvents, recordPaymentEvent } from "./payment-events";

const ORDER_NUMBER = "WW-20260101-ABCDEF";

const event: TPaymentEventInput = {
	orderNumber: ORDER_NUMBER,
	transactionId: "tx-1",
	transactionStatus: "pending",
	fraudStatus: null,
	statusCode: "201",
	grossAmount: "270000.00",
	paymentType: "qris",
	origin: PAYMENT_EVENT_ORIGIN.NOTIFICATION,
	signatureValid: true,
	raw: { order_id: ORDER_NUMBER },
};

describe("payment events repository", (): void => {
	it("records each transaction status once", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		expect(await recordPaymentEvent(db, event, TEST_NOW)).toBe(true);
		expect(await recordPaymentEvent(db, event, TEST_NOW + 1)).toBe(false);
		expect(
			await recordPaymentEvent(
				db,
				{ ...event, transactionStatus: "settlement", signatureValid: false },
				TEST_NOW + 2,
			),
		).toBe(true);
		const events = await listPaymentEvents(db, ORDER_NUMBER);
		expect(events).toHaveLength(2);
		expect(events[0]).toMatchObject({
			transactionStatus: "pending",
			signatureValid: true,
			rawJson: JSON.stringify(event.raw),
			createdAt: TEST_NOW,
		});
		expect(events[1]).toMatchObject({
			transactionStatus: "settlement",
			signatureValid: false,
		});
		expect(await listPaymentEvents(db, "missing")).toEqual([]);
	});
});
