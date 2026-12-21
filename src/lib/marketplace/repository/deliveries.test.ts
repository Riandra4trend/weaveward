import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import {
	DELIVERY_CHANNEL,
	DELIVERY_KIND,
	DELIVERY_STATUS,
	ENTITLEMENT_KIND,
} from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import type { TMarketplaceDelivery } from "../schema/fulfilment";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import {
	createDelivery,
	listDeliveries,
	listOrderDeliveries,
	recordDeliveryAttempt,
	requireDelivery,
	setDeliveryStatus,
} from "./deliveries";
import { createEntitlements } from "./entitlements";
import { insertOrder, insertProduct } from "./fulfilment-fixtures";

const EMAIL = "buyer@example.com";

const receipt = (
	db: TMarketplaceDatabase,
	orderId: string,
	now: number,
): Promise<TMarketplaceDelivery> =>
	createDelivery(
		db,
		{
			entitlementId: null,
			orderId,
			channel: DELIVERY_CHANNEL.EMAIL,
			kind: DELIVERY_KIND.RECEIPT,
		},
		now,
	);

const ids = (deliveries: readonly TMarketplaceDelivery[]): string[] => [
	...A.map(deliveries, (item: TMarketplaceDelivery): string => item.id),
];

describe("deliveries repository", (): void => {
	it("counts attempts and completes on sent or skipped", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const productId = await insertProduct(db, "fixture");
		const order = await insertOrder(db, productId, EMAIL, null, 1);
		const created = await receipt(db, order.orderId, TEST_NOW);
		expect(created.status).toBe(DELIVERY_STATUS.PENDING);
		expect(created.attempts).toBe(0);
		expect(created.completedAt).toBeNull();
		const failed = await recordDeliveryAttempt(
			db,
			created.id,
			{ status: DELIVERY_STATUS.FAILED, error: "timeout" },
			TEST_NOW + 1,
		);
		expect(failed.attempts).toBe(1);
		expect(failed.lastError).toBe("timeout");
		expect(failed.lastAttemptAt).toBe(TEST_NOW + 1);
		expect(failed.completedAt).toBeNull();
		const sent = await recordDeliveryAttempt(
			db,
			created.id,
			{ status: DELIVERY_STATUS.SENT, error: null },
			TEST_NOW + 2,
		);
		expect(sent.attempts).toBe(2);
		expect(sent.lastError).toBeNull();
		expect(sent.completedAt).toBe(TEST_NOW + 2);
		const skipped = await recordDeliveryAttempt(
			db,
			(await receipt(db, order.orderId, TEST_NOW)).id,
			{ status: DELIVERY_STATUS.SKIPPED, error: null },
			TEST_NOW + 3,
		);
		expect(skipped.completedAt).toBe(TEST_NOW + 3);
		await expect(requireDelivery(db, "missing")).rejects.toThrow();
	});

	it("sets status without counting an attempt", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const productId = await insertProduct(db, "fixture");
		const order = await insertOrder(db, productId, EMAIL, null, 1);
		const created = await receipt(db, order.orderId, TEST_NOW);
		const manual = await setDeliveryStatus(
			db,
			created.id,
			DELIVERY_STATUS.MANUAL,
			TEST_NOW + 1,
		);
		expect(manual.status).toBe(DELIVERY_STATUS.MANUAL);
		expect(manual.attempts).toBe(0);
		expect(manual.completedAt).toBeNull();
		const sent = await setDeliveryStatus(
			db,
			created.id,
			DELIVERY_STATUS.SENT,
			TEST_NOW + 2,
		);
		expect(sent.attempts).toBe(0);
		expect(sent.completedAt).toBe(TEST_NOW + 2);
		await expect(
			setDeliveryStatus(db, "missing", DELIVERY_STATUS.SENT, TEST_NOW),
		).rejects.toThrow();
	});

	it("lists order deliveries linked by order or entitlement", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const productId = await insertProduct(db, "fixture");
		const order = await insertOrder(db, productId, EMAIL, null, 1);
		const other = await insertOrder(db, productId, EMAIL, null, 1);
		const [entitlement] = await createEntitlements(
			db,
			[
				{
					customerId: null,
					email: EMAIL,
					orderItemId: order.orderItemIds[0] ?? "",
					productId,
					kind: ENTITLEMENT_KIND.DESIGN,
				},
			],
			TEST_NOW,
		);
		const byOrder = await receipt(db, order.orderId, TEST_NOW);
		const byEntitlement = await createDelivery(
			db,
			{
				entitlementId: entitlement?.id ?? "",
				orderId: null,
				channel: DELIVERY_CHANNEL.DOWNLOAD,
				kind: DELIVERY_KIND.DESIGN_FILE,
			},
			TEST_NOW + 1,
		);
		await receipt(db, other.orderId, TEST_NOW + 2);
		expect(ids(await listOrderDeliveries(db, order.orderId))).toEqual([
			byOrder.id,
			byEntitlement.id,
		]);
	});

	it("pages deliveries newest updated first", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const productId = await insertProduct(db, "fixture");
		const order = await insertOrder(db, productId, EMAIL, null, 1);
		const older = await receipt(db, order.orderId, TEST_NOW);
		const newer = await receipt(db, order.orderId, TEST_NOW + 1);
		await setDeliveryStatus(db, older.id, DELIVERY_STATUS.FAILED, TEST_NOW + 2);
		const page = await listDeliveries(db, {});
		expect(page.total).toBe(2);
		expect(ids(page.items)).toEqual([older.id, newer.id]);
		const failed = await listDeliveries(db, {
			status: DELIVERY_STATUS.FAILED,
			pageSize: 1,
		});
		expect(failed.total).toBe(1);
		expect(ids(failed.items)).toEqual([older.id]);
		expect(failed.pageSize).toBe(1);
	});
});
