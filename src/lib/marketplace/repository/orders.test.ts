import { describe, expect, it } from "vitest";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	CATEGORY_SLUG,
	LICENSE_TIER,
	ORDER_STATUS,
	PRODUCT_SOURCE,
	PURCHASE_OPTION,
	type TOrderStatus,
} from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import type { TOrderInputValues, TOrderPaymentUpdate } from "../schema/order";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import {
	claimGuestOrders,
	createOrder,
	getOrderById,
	getOrderByNumber,
	listCustomerOrders,
	listOrders,
	requireOrderWithItems,
	setOrderSnap,
	updateOrderPayment,
} from "./orders";
import { createProduct } from "./products";

const CUSTOMER_ID = "customer-1";
const INSERT_CUSTOMER =
	"INSERT INTO mp_customers (id, email, password_hash, created_at, updated_at) VALUES (?, ?, ?, ?, ?)";
const PAY_URL = "https://pay.example";

const seedOrder = async (
	db: TMarketplaceDatabase,
	overrides: Partial<TOrderInputValues>,
	now: number,
): Promise<TOrderInputValues> => {
	const product = await createProduct(
		db,
		{
			slug: `shop-${now}`,
			name: "Shop",
			categorySlug: CATEGORY_SLUG.ECOMMERCE,
			source: PRODUCT_SOURCE.EXISTING,
		},
		now,
	);
	return {
		orderNumber: `WW-20260101-${now}`,
		customerId: null,
		email: "Buyer@Example.com",
		subtotalIdr: 300_000,
		discountIdr: 30_000,
		totalIdr: 270_000,
		discountCode: "LAUNCH10",
		items: [
			{
				productId: product.id,
				productSlug: product.slug,
				productName: product.name,
				option: PURCHASE_OPTION.DESIGN,
				licenseTier: LICENSE_TIER.COMMERCIAL,
				licenseName: "Commercial",
				multiplierBp: 15000,
				basePriceIdr: 100_000,
				unitPriceIdr: 150_000,
				quantity: 2,
				lineTotalIdr: 300_000,
			},
		],
		...overrides,
	};
};

const paidUpdate: TOrderPaymentUpdate = {
	status: ORDER_STATUS.PAID,
	paymentType: "qris",
	transactionId: "tx-1",
	transactionStatus: "settlement",
	fraudStatus: "accept",
	paidAt: TEST_NOW + 10,
};

describe("orders repository", (): void => {
	it("creates an order with items and reads it back", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const values = await seedOrder(db, {}, TEST_NOW);
		const order = await createOrder(db, values, TEST_NOW);
		expect(order).toMatchObject({
			orderNumber: values.orderNumber,
			email: "buyer@example.com",
			status: ORDER_STATUS.PENDING,
			totalIdr: 270_000,
			paidAt: null,
		});
		expect(order.items).toHaveLength(1);
		expect(order.items[0]).toMatchObject({ orderId: order.id, quantity: 2 });
		expect((await getOrderById(db, order.id))?.orderNumber).toBe(
			values.orderNumber,
		);
		expect(await getOrderByNumber(db, "missing")).toBeNull();
		await expect(requireOrderWithItems(db, "missing")).rejects.toThrow(
			MARKETPLACE_MESSAGE.ERROR.ORDER_NOT_FOUND,
		);
	});

	it("rejects inconsistent totals without writing", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const subtotalOff = await seedOrder(db, { subtotalIdr: 299_000 }, TEST_NOW);
		await expect(createOrder(db, subtotalOff, TEST_NOW)).rejects.toThrow(
			MARKETPLACE_MESSAGE.ERROR.INVALID_INPUT,
		);
		const totalOff = await seedOrder(db, { totalIdr: 300_000 }, TEST_NOW + 1);
		await expect(createOrder(db, totalOff, TEST_NOW)).rejects.toThrow(
			MARKETPLACE_MESSAGE.ERROR.INVALID_INPUT,
		);
		expect((await listOrders(db, {})).total).toBe(0);
	});

	it("rejects a duplicate order number atomically", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const values = await seedOrder(db, {}, TEST_NOW);
		await createOrder(db, values, TEST_NOW);
		await expect(createOrder(db, values, TEST_NOW)).rejects.toThrow(
			MARKETPLACE_MESSAGE.ERROR.ORDER_CONFLICT,
		);
		expect(
			(await requireOrderWithItems(db, values.orderNumber)).items,
		).toHaveLength(1);
	});

	it("updates payment only from the expected status", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const values = await seedOrder(db, {}, TEST_NOW);
		await createOrder(db, values, TEST_NOW);
		const pay = (expected: TOrderStatus, now: number): Promise<boolean> =>
			updateOrderPayment(db, values.orderNumber, expected, paidUpdate, now);
		expect(await pay(ORDER_STATUS.PENDING, TEST_NOW + 10)).toBe(true);
		expect(await pay(ORDER_STATUS.PENDING, TEST_NOW + 20)).toBe(false);
		const refund = { ...paidUpdate, status: ORDER_STATUS.REFUNDED };
		const refunded = await updateOrderPayment(
			db,
			values.orderNumber,
			ORDER_STATUS.PAID,
			{ ...refund, paidAt: null },
			TEST_NOW + 30,
		);
		expect(refunded).toBe(true);
		await setOrderSnap(db, values.orderNumber, "snap", PAY_URL, TEST_NOW + 40);
		expect(await getOrderByNumber(db, values.orderNumber)).toMatchObject({
			status: ORDER_STATUS.REFUNDED,
			midtransTransactionId: "tx-1",
			midtransSnapToken: "snap",
			midtransRedirectUrl: PAY_URL,
			paidAt: TEST_NOW + 10,
		});
		await expect(
			setOrderSnap(db, "missing", "snap", PAY_URL, TEST_NOW),
		).rejects.toThrow(MARKETPLACE_MESSAGE.ERROR.ORDER_NOT_FOUND);
	});

	it("claims guest orders and lists them per customer", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		await db
			.prepare(INSERT_CUSTOMER)
			.bind(CUSTOMER_ID, "buyer@example.com", "hash", TEST_NOW, TEST_NOW)
			.run();
		for (const offset of [0, 1]) {
			const values = await seedOrder(db, {}, TEST_NOW + offset);
			await createOrder(db, values, TEST_NOW + offset);
		}
		const other = { email: "other@example.com" };
		await createOrder(db, await seedOrder(db, other, TEST_NOW + 2), TEST_NOW);
		const claim = (email: string): Promise<number> =>
			claimGuestOrders(db, email, CUSTOMER_ID, TEST_NOW);
		expect(await claim("BUYER@example.com")).toBe(2);
		expect(await claim("buyer@example.com")).toBe(0);
		const orders = await listCustomerOrders(db, CUSTOMER_ID);
		expect(orders[0]?.createdAt).toBe(TEST_NOW + 1);
		expect(orders).toHaveLength(2);
	});

	it("pages and searches orders", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		await createOrder(db, await seedOrder(db, {}, TEST_NOW), TEST_NOW);
		const second = await seedOrder(db, { email: "x_y@ex.com" }, TEST_NOW + 1);
		await createOrder(db, second, TEST_NOW + 1);
		const page = await listOrders(db, { pageSize: 1 });
		expect(page).toMatchObject({ total: 2, page: 1, pageSize: 1 });
		expect(page.items[0]?.orderNumber).toBe(second.orderNumber);
		expect((await listOrders(db, { search: "x_y" })).total).toBe(1);
		expect((await listOrders(db, { search: "x%y" })).total).toBe(0);
		expect((await listOrders(db, { status: ORDER_STATUS.PAID })).total).toBe(0);
		const pending = await listOrders(db, { status: ORDER_STATUS.PENDING });
		expect(pending.total).toBe(2);
	});
});
