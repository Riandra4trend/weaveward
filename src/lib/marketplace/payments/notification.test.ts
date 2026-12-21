import { describe, expect, it, vi } from "vitest";
import { HTTP_STATUS } from "@/shared/http";
import { fakeMidtrans, testPaymentContext } from "../checkout/test-fixtures";
import { MIDTRANS_TRANSACTION_STATUS, ORDER_STATUS } from "../constants";
import { getDiscountByCode } from "../repository/discounts";
import { getOrderByNumber } from "../repository/orders";
import { listPaymentEvents } from "../repository/payment-events";
import { openMarketplaceTestDatabase } from "../test-database";
import { PAYMENT_OUTCOME } from "./constants";
import { handleMidtransNotification, syncOrderPayment } from "./notification";
import {
	grossOf,
	seedPendingOrder as seedOrder,
	signedNotification as notification,
	statusReply,
	TEST_DISCOUNT_CODE,
	TEST_ORDER_NUMBER as ORDER_NUMBER,
} from "./notification-fixtures";

describe("Midtrans notification processing", (): void => {
	it("rejects an invalid signature with 401 and records nothing", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const total = await seedOrder(db);
		const midtrans = statusReply(
			MIDTRANS_TRANSACTION_STATUS.SETTLEMENT,
			grossOf(total),
		);
		const context = testPaymentContext(db, midtrans.fetcher);
		const body = {
			...(await notification(
				grossOf(total),
				MIDTRANS_TRANSACTION_STATUS.SETTLEMENT,
			)),
			signature_key: "forged",
		};
		await expect(
			handleMidtransNotification(context, body),
		).rejects.toMatchObject({
			status: HTTP_STATUS.UNAUTHORIZED,
		});
		expect(midtrans.calls).toHaveLength(0);
		expect(await listPaymentEvents(db, ORDER_NUMBER)).toHaveLength(0);
	});

	it("marks settlement paid, fulfils once, redeems the discount and ignores duplicates", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const total = await seedOrder(db);
		const midtrans = statusReply(
			MIDTRANS_TRANSACTION_STATUS.SETTLEMENT,
			grossOf(total),
		);
		const context = testPaymentContext(db, midtrans.fetcher);
		const body = await notification(
			grossOf(total),
			MIDTRANS_TRANSACTION_STATUS.SETTLEMENT,
		);
		const first = await handleMidtransNotification(context, body);
		const second = await handleMidtransNotification(context, body);
		expect(first.outcome).toBe(PAYMENT_OUTCOME.APPLIED);
		expect(second.outcome).toBe(PAYMENT_OUTCOME.DUPLICATE);
		const order = await getOrderByNumber(db, ORDER_NUMBER);
		expect(order).toMatchObject({
			status: ORDER_STATUS.PAID,
			paymentType: "qris",
			midtransTransactionId: "trx-1",
			paidAt: context.now,
		});
		expect(context.onStatusChange).toHaveBeenCalledTimes(1);
		expect(context.onStatusChange).toHaveBeenCalledWith(
			db,
			order?.id,
			ORDER_STATUS.PENDING,
			context.now,
		);
		expect((await getDiscountByCode(db, TEST_DISCOUNT_CODE))?.redemptions).toBe(
			1,
		);
		expect(midtrans.calls[0]?.url).toBe(
			`https://api.sandbox.midtrans.com/v2/${ORDER_NUMBER}/status`,
		);
	});

	it("ignores an amount mismatch without changing the order", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const total = await seedOrder(db);
		const midtrans = statusReply(
			MIDTRANS_TRANSACTION_STATUS.SETTLEMENT,
			grossOf(total - 1),
		);
		const context = testPaymentContext(db, midtrans.fetcher);
		const result = await handleMidtransNotification(
			context,
			await notification(
				grossOf(total - 1),
				MIDTRANS_TRANSACTION_STATUS.SETTLEMENT,
			),
		);
		expect(result.outcome).toBe(PAYMENT_OUTCOME.AMOUNT_MISMATCH);
		expect((await getOrderByNumber(db, ORDER_NUMBER))?.status).toBe(
			ORDER_STATUS.PENDING,
		);
		expect(context.onStatusChange).not.toHaveBeenCalled();
	});

	it.each([
		[MIDTRANS_TRANSACTION_STATUS.EXPIRE, ORDER_STATUS.EXPIRED],
		[MIDTRANS_TRANSACTION_STATUS.DENY, ORDER_STATUS.FAILED],
	])(
		"moves %s to %s and notifies fulfilment",
		async (transactionStatus, expected): Promise<void> => {
			const db = await openMarketplaceTestDatabase();
			const total = await seedOrder(db);
			const midtrans = statusReply(transactionStatus, grossOf(total));
			const context = testPaymentContext(db, midtrans.fetcher);
			const result = await handleMidtransNotification(
				context,
				await notification(grossOf(total), transactionStatus),
			);
			expect(result.outcome).toBe(PAYMENT_OUTCOME.APPLIED);
			const order = await getOrderByNumber(db, ORDER_NUMBER);
			expect(order?.status).toBe(expected);
			expect(order?.paidAt).toBeNull();
			expect(context.onStatusChange).toHaveBeenCalledTimes(1);
			expect(
				(await getDiscountByCode(db, TEST_DISCOUNT_CODE))?.redemptions,
			).toBe(0);
		},
	);

	it("reverts and releases the event when fulfilment fails so a retry succeeds", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const total = await seedOrder(db);
		const midtrans = statusReply(
			MIDTRANS_TRANSACTION_STATUS.SETTLEMENT,
			grossOf(total),
		);
		const context = testPaymentContext(db, midtrans.fetcher);
		const failing = {
			...context,
			onStatusChange: vi.fn(
				(): Promise<void> => Promise.reject(new Error("db down")),
			),
		};
		const body = await notification(
			grossOf(total),
			MIDTRANS_TRANSACTION_STATUS.SETTLEMENT,
		);
		await expect(handleMidtransNotification(failing, body)).rejects.toThrow(
			"db down",
		);
		expect((await getOrderByNumber(db, ORDER_NUMBER))?.status).toBe(
			ORDER_STATUS.PENDING,
		);
		expect(await listPaymentEvents(db, ORDER_NUMBER)).toHaveLength(0);
		const retry = await handleMidtransNotification(context, body);
		expect(retry.outcome).toBe(PAYMENT_OUTCOME.APPLIED);
		expect(context.onStatusChange).toHaveBeenCalledTimes(1);
	});

	it("syncs through the Status API and treats an unknown transaction as not found", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const total = await seedOrder(db);
		const paid = statusReply(
			MIDTRANS_TRANSACTION_STATUS.SETTLEMENT,
			grossOf(total),
		);
		const synced = await syncOrderPayment(
			testPaymentContext(db, paid.fetcher),
			ORDER_NUMBER,
		);
		expect(synced.outcome).toBe(PAYMENT_OUTCOME.APPLIED);
		const missing = fakeMidtrans(
			(): Response =>
				Response.json(
					{ status_code: "404" },
					{ status: HTTP_STATUS.NOT_FOUND },
				),
		);
		const none = await syncOrderPayment(
			testPaymentContext(db, missing.fetcher),
			ORDER_NUMBER,
		);
		expect(none.outcome).toBe(PAYMENT_OUTCOME.NOT_FOUND);
	});
});
