import { describe, expect, it, vi } from "vitest";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { DISCOUNT_KIND, ORDER_STATUS, PURCHASE_OPTION } from "../constants";
import { midtransAuthorization } from "../payments/midtrans-api";
import { PAYMENT_METHOD, SNAP_PAYMENT } from "../payments/constants";
import {
	itemDetailsTotal,
	snapEnabledPayments,
	type TSnapTransactionRequest,
} from "../payments/snap-payload";
import { createDiscount } from "../repository/discounts";
import { getOrderByNumber } from "../repository/orders";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import { canViewOrder, verifyOrderAccessToken } from "./order-access";
import type { TCheckoutInput } from "./schema";
import { startCheckout, type TCheckoutContext } from "./start-checkout";
import {
	designLine,
	fakeMidtrans,
	seedProduct,
	TEST_SERVER_KEY,
	testPaymentContext,
	type TFakeCall,
} from "./test-fixtures";

const SECRET = "order-secret";
const SNAP_REPLY = {
	token: "snap-token",
	redirect_url: "https://app.sandbox.midtrans.com/snap/v4/redirection/abc",
};

const checkoutInput = (discountCode: string | null): TCheckoutInput => ({
	email: "buyer@example.com",
	name: "Buyer",
	items: [
		designLine("shop", 2),
		{ ...designLine("kit", 1), option: PURCHASE_OPTION.BUNDLE },
	],
	discountCode,
	paymentMethod: PAYMENT_METHOD.VIRTUAL_ACCOUNT,
	licenseAccepted: true,
});

type TCheckoutSetup = {
	context: TCheckoutContext;
	calls: TFakeCall[];
};

const setup = async (): Promise<TCheckoutSetup> => {
	const db = await openMarketplaceTestDatabase();
	await seedProduct(db, "shop", true);
	await seedProduct(db, "kit", true);
	await createDiscount(
		db,
		{ code: "save", kind: DISCOUNT_KIND.PERCENT, value: 3333 },
		TEST_NOW,
	);
	await createDiscount(
		db,
		{ code: "free", kind: DISCOUNT_KIND.FIXED, value: 100_000_000 },
		TEST_NOW,
	);
	const midtrans = fakeMidtrans((): Response => Response.json(SNAP_REPLY));
	return {
		calls: midtrans.calls,
		context: {
			...testPaymentContext(db, midtrans.fetcher),
			orderSecret: SECRET,
			siteOrigin: "https://weaveward.test",
			onSnapReady: vi.fn((): Promise<void> => Promise.resolve()),
		},
	};
};

describe("startCheckout", (): void => {
	it("creates the order and a Snap transaction whose items sum to the gross amount", async (): Promise<void> => {
		const { context, calls } = await setup();
		const result = await startCheckout(context, checkoutInput("SAVE"), {
			customerId: null,
			email: null,
		});
		const order = await getOrderByNumber(context.db, result.orderNumber);
		const request = JSON.parse(
			String(calls[0]?.init.body),
		) as TSnapTransactionRequest;
		expect(order?.discountIdr).toBeGreaterThan(0);
		expect(request.transaction_details).toEqual({
			order_id: result.orderNumber,
			gross_amount: order?.totalIdr,
		});
		expect(itemDetailsTotal(request.item_details)).toBe(order?.totalIdr);
		expect(request.item_details.at(-1)?.price).toBe(-(order?.discountIdr ?? 0));
		expect(request.enabled_payments).toContain(SNAP_PAYMENT.MANDIRI_BILL);
		expect(request.callbacks.finish).toBe(
			`https://weaveward.test${new URL(result.orderUrl).pathname}${new URL(result.orderUrl).search}`,
		);
		expect(request.expiry).toEqual({ unit: "hour", duration: 24 });
		expect(new Headers(calls[0]?.init.headers).get("Authorization")).toBe(
			midtransAuthorization(TEST_SERVER_KEY),
		);
		expect(order?.midtransSnapToken).toBe(SNAP_REPLY.token);
		expect(result.snapToken).toBe(SNAP_REPLY.token);
		expect(context.onSnapReady).toHaveBeenCalledTimes(1);
		expect(
			await verifyOrderAccessToken(
				result.orderNumber,
				result.accessToken,
				SECRET,
			),
		).toBe(true);
	});

	it("uses the signed-in email and completes a zero total order without Snap", async (): Promise<void> => {
		const { context, calls } = await setup();
		const result = await startCheckout(context, checkoutInput("FREE"), {
			customerId: null,
			email: "member@example.com",
		});
		const order = await getOrderByNumber(context.db, result.orderNumber);
		expect(calls).toHaveLength(0);
		expect(result.snapToken).toBeNull();
		expect(order).toMatchObject({
			email: "member@example.com",
			totalIdr: 0,
			status: ORDER_STATUS.PAID,
		});
		expect(context.onStatusChange).toHaveBeenCalledTimes(1);
	});

	it("requires an email for guests", async (): Promise<void> => {
		const { context } = await setup();
		await expect(
			startCheckout(
				context,
				{ ...checkoutInput(null), email: undefined },
				{ customerId: null, email: null },
			),
		).rejects.toThrow(MARKETPLACE_MESSAGE.CHECKOUT.EMAIL_REQUIRED);
	});
});

describe("order access", (): void => {
	it("allows the owner or a valid token and nobody else", async (): Promise<void> => {
		const { context } = await setup();
		const result = await startCheckout(context, checkoutInput(null), {
			customerId: null,
			email: null,
		});
		const order = await getOrderByNumber(context.db, result.orderNumber);
		if (!order) throw new Error("missing order");
		const view = (
			customerId: string | null,
			accessToken: string | null,
		): Promise<boolean> =>
			canViewOrder(order, { customerId, accessToken }, SECRET);
		expect(await view(null, result.accessToken)).toBe(true);
		expect(await view(null, null)).toBe(false);
		expect(await view("someone", null)).toBe(false);
		expect(await view(null, `${result.accessToken}x`)).toBe(false);
		expect(
			await verifyOrderAccessToken("WW-OTHER", result.accessToken, SECRET),
		).toBe(false);
	});

	it("maps payment methods to Snap channels", (): void => {
		expect(snapEnabledPayments(PAYMENT_METHOD.EWALLET, true)).toContain(
			SNAP_PAYMENT.DANA,
		);
		expect(snapEnabledPayments(PAYMENT_METHOD.EWALLET, false)).not.toContain(
			SNAP_PAYMENT.DANA,
		);
		expect(snapEnabledPayments(PAYMENT_METHOD.QRIS, false)).toEqual([
			SNAP_PAYMENT.QRIS,
		]);
	});
});
