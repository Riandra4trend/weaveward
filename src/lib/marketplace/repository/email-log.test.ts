import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { EMAIL_STATUS, EMAIL_TEMPLATE } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import type { TMarketplaceEmailLog } from "../schema/fulfilment";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import { listEmailLog, logEmail } from "./email-log";

const ids = (entries: readonly TMarketplaceEmailLog[]): string[] => [
	...A.map(entries, (entry: TMarketplaceEmailLog): string => entry.id),
];

const log = (
	db: TMarketplaceDatabase,
	orderId: string | null,
	deliveryId: string | null,
	now: number,
): Promise<TMarketplaceEmailLog> =>
	logEmail(
		db,
		{
			recipient: "buyer@example.com",
			template: EMAIL_TEMPLATE.ORDER_RECEIPT,
			subject: "Receipt",
			status: EMAIL_STATUS.SENT,
			orderId,
			deliveryId,
		},
		now,
	);

describe("email log repository", (): void => {
	it("records an email with defaults", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const entry = await log(db, null, null, TEST_NOW);
		expect(entry.providerId).toBeNull();
		expect(entry.customerId).toBeNull();
		expect(entry.createdAt).toBe(TEST_NOW);
		expect((await listEmailLog(db, {})).items).toEqual([entry]);
	});

	it("filters by order and delivery, newest first", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const first = await log(db, "order-a", "delivery-a", TEST_NOW);
		const second = await log(db, "order-a", "delivery-b", TEST_NOW + 1);
		const third = await log(db, "order-b", null, TEST_NOW + 2);
		const all = await listEmailLog(db, {});
		expect(all.total).toBe(3);
		expect(ids(all.items)).toEqual([third.id, second.id, first.id]);
		const byOrder = await listEmailLog(db, { orderId: "order-a" });
		expect(ids(byOrder.items)).toEqual([second.id, first.id]);
		const byDelivery = await listEmailLog(db, { deliveryId: "delivery-a" });
		expect(ids(byDelivery.items)).toEqual([first.id]);
		const both = await listEmailLog(db, {
			orderId: "order-b",
			deliveryId: "delivery-a",
		});
		expect(both.total).toBe(0);
		const paged = await listEmailLog(db, { page: 2, pageSize: 2 });
		expect(paged.total).toBe(3);
		expect(ids(paged.items)).toEqual([first.id]);
		expect(paged.page).toBe(2);
	});
});
