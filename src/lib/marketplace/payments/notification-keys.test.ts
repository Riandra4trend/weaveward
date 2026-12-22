import { describe, expect, it } from "vitest";
import { HTTP_STATUS } from "@/shared/http";
import {
	fakeMidtrans,
	TEST_MIDTRANS_CONFIG,
	TEST_PREVIOUS_SIGNATURE_SECRET,
	TEST_SERVER_KEY,
	TEST_SIGNATURE_SECRET,
	testPaymentContext,
} from "../checkout/test-fixtures";
import { MIDTRANS_TRANSACTION_STATUS, ORDER_STATUS } from "../constants";
import { getOrderByNumber } from "../repository/orders";
import { listPaymentEvents } from "../repository/payment-events";
import { openMarketplaceTestDatabase } from "../test-database";
import { midtransConfigFrom } from "./config";
import { PAYMENT_OUTCOME } from "./constants";
import { createSnapTransaction } from "./midtrans-api";
import { handleMidtransNotification, syncOrderPayment } from "./notification";
import {
	grossOf,
	seedPendingOrder,
	signedNotification,
	statusReply,
	TEST_ORDER_NUMBER,
} from "./notification-fixtures";
import type { TSnapTransactionRequest } from "./snap-payload";

const SETTLEMENT = MIDTRANS_TRANSACTION_STATUS.SETTLEMENT;

describe("Midtrans signature secret keys", (): void => {
	it.each([
		["current", TEST_SIGNATURE_SECRET],
		["previous", TEST_PREVIOUS_SIGNATURE_SECRET],
	])(
		"accepts a notification signed with the %s secret",
		async (_label, secret): Promise<void> => {
			const db = await openMarketplaceTestDatabase();
			const total = await seedPendingOrder(db);
			const midtrans = statusReply(SETTLEMENT, grossOf(total));
			const result = await handleMidtransNotification(
				testPaymentContext(db, midtrans.fetcher),
				await signedNotification(grossOf(total), SETTLEMENT, secret),
			);
			expect(result.outcome).toBe(PAYMENT_OUTCOME.APPLIED);
		},
	);

	it("rejects a notification signed with the server key", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const total = await seedPendingOrder(db);
		const midtrans = statusReply(SETTLEMENT, grossOf(total));
		await expect(
			handleMidtransNotification(
				testPaymentContext(db, midtrans.fetcher),
				await signedNotification(grossOf(total), SETTLEMENT, TEST_SERVER_KEY),
			),
		).rejects.toMatchObject({ status: HTTP_STATUS.UNAUTHORIZED });
		expect(midtrans.calls).toHaveLength(0);
	});

	it("answers 503 without a signature secret while order sync keeps working", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const total = await seedPendingOrder(db);
		const midtrans = statusReply(SETTLEMENT, grossOf(total));
		const context = {
			...testPaymentContext(db, midtrans.fetcher),
			config: { ...TEST_MIDTRANS_CONFIG, signatureSecretKeys: [] },
		};
		await expect(
			handleMidtransNotification(
				context,
				await signedNotification(grossOf(total), SETTLEMENT),
			),
		).rejects.toMatchObject({ status: HTTP_STATUS.SERVICE_UNAVAILABLE });
		expect(midtrans.calls).toHaveLength(0);
		const synced = await syncOrderPayment(context, TEST_ORDER_NUMBER);
		expect(synced.outcome).toBe(PAYMENT_OUTCOME.APPLIED);
		expect(synced.order?.status).toBe(ORDER_STATUS.PAID);
	});

	it("reads both secrets from the environment and never the server key", (): void => {
		const config = midtransConfigFrom({
			MIDTRANS_SERVER_KEY: TEST_SERVER_KEY,
			MIDTRANS_SIGNATURE_SECRET_KEY: TEST_SIGNATURE_SECRET,
			MIDTRANS_SIGNATURE_SECRET_KEY_PREVIOUS: "",
		});
		expect(config.signatureSecretKeys).toEqual([TEST_SIGNATURE_SECRET]);
		expect(midtransConfigFrom({}).signatureSecretKeys).toEqual([]);
	});
});

describe("Midtrans key permissions", (): void => {
	it.each([
		[
			"an HTTP 403",
			(): Response =>
				Response.json(
					{ status_code: "403" },
					{ status: HTTP_STATUS.FORBIDDEN },
				),
		],
		[
			"a 403 status code in the body",
			(): Response => Response.json({ status_code: "403" }),
		],
	])(
		"treats %s from the Status API as a configuration error",
		async (_label, reply): Promise<void> => {
			const db = await openMarketplaceTestDatabase();
			await seedPendingOrder(db);
			const midtrans = fakeMidtrans(reply);
			await expect(
				syncOrderPayment(
					testPaymentContext(db, midtrans.fetcher),
					TEST_ORDER_NUMBER,
				),
			).rejects.toMatchObject({ status: HTTP_STATUS.SERVICE_UNAVAILABLE });
			expect((await getOrderByNumber(db, TEST_ORDER_NUMBER))?.status).toBe(
				ORDER_STATUS.PENDING,
			);
			expect(await listPaymentEvents(db, TEST_ORDER_NUMBER)).toHaveLength(0);
		},
	);

	it("treats a 403 from Snap as a configuration error", async (): Promise<void> => {
		const midtrans = fakeMidtrans(
			(): Response =>
				Response.json(
					{ error_messages: [] },
					{ status: HTTP_STATUS.FORBIDDEN },
				),
		);
		await expect(
			createSnapTransaction(
				TEST_MIDTRANS_CONFIG,
				{} as TSnapTransactionRequest,
				midtrans.fetcher,
			),
		).rejects.toMatchObject({ status: HTTP_STATUS.SERVICE_UNAVAILABLE });
	});
});
