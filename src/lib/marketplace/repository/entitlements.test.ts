import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { ENTITLEMENT_KIND, ENTITLEMENT_STATUS } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import type {
	TEntitlementInput,
	TMarketplaceEntitlement,
} from "../schema/fulfilment";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import {
	claimGuestEntitlements,
	createEntitlements,
	grantEntitlement,
	hasGrantedEntitlement,
	listCustomerEntitlements,
	listOrderEntitlements,
	requireEntitlement,
	revokeEntitlement,
	revokeOrderEntitlements,
} from "./entitlements";
import {
	insertCustomer,
	insertOrder,
	insertProduct,
	type TFulfilmentFixture,
} from "./fulfilment-fixtures";

const GUEST_EMAIL = "guest@example.com";

type TSetup = { db: TMarketplaceDatabase; fixture: TFulfilmentFixture };

const setup = async (): Promise<TSetup> => {
	const db = await openMarketplaceTestDatabase();
	const productId = await insertProduct(db, "fixture");
	const fixture = await insertOrder(db, productId, GUEST_EMAIL, null, 2);
	return { db, fixture };
};

const inputsFor = (
	fixture: TFulfilmentFixture,
	customerId: string | null,
): TEntitlementInput[] => [
	...A.map(
		fixture.orderItemIds,
		(orderItemId: string): TEntitlementInput => ({
			customerId,
			email: GUEST_EMAIL,
			orderItemId,
			productId: fixture.productId,
			kind: ENTITLEMENT_KIND.DESIGN,
		}),
	),
];

const ids = (entitlements: readonly TMarketplaceEntitlement[]): string[] => [
	...A.map(entitlements, (item: TMarketplaceEntitlement): string => item.id),
];

describe("entitlements repository", (): void => {
	it("creates entitlements idempotently", async (): Promise<void> => {
		const { db, fixture } = await setup();
		const first = await createEntitlements(
			db,
			inputsFor(fixture, null),
			TEST_NOW,
		);
		const second = await createEntitlements(
			db,
			inputsFor(fixture, null),
			TEST_NOW + 1,
		);
		expect(first).toHaveLength(2);
		expect(ids(second)).toEqual(ids(first));
		expect(await listOrderEntitlements(db, fixture.orderId)).toHaveLength(2);
		expect(first[0]?.status).toBe(ENTITLEMENT_STATUS.PENDING);
		expect(await createEntitlements(db, [], TEST_NOW)).toEqual([]);
	});

	it("grants and revokes entitlements", async (): Promise<void> => {
		const { db, fixture } = await setup();
		const customerId = await insertCustomer(db, "buyer@example.com");
		const [created] = await createEntitlements(
			db,
			inputsFor(fixture, customerId),
			TEST_NOW,
		);
		const id = created?.id ?? "";
		const revoked = await revokeEntitlement(db, id, "refund", TEST_NOW + 1);
		expect(revoked.status).toBe(ENTITLEMENT_STATUS.REVOKED);
		expect(revoked.revokeReason).toBe("refund");
		expect(revoked.revokedAt).toBe(TEST_NOW + 1);
		const granted = await grantEntitlement(db, id, TEST_NOW + 2);
		expect(granted.status).toBe(ENTITLEMENT_STATUS.GRANTED);
		expect(granted.grantedAt).toBe(TEST_NOW + 2);
		expect(granted.revokedAt).toBeNull();
		expect(granted.revokeReason).toBeNull();
		expect(
			await revokeOrderEntitlements(
				db,
				fixture.orderId,
				"chargeback",
				TEST_NOW + 3,
			),
		).toBe(2);
		expect((await requireEntitlement(db, id)).revokeReason).toBe("chargeback");
		await expect(grantEntitlement(db, "missing", TEST_NOW)).rejects.toThrow();
		await expect(requireEntitlement(db, "missing")).rejects.toThrow();
	});

	it("reports granted entitlements per customer", async (): Promise<void> => {
		const { db, fixture } = await setup();
		const customerId = await insertCustomer(db, "buyer@example.com");
		const [created] = await createEntitlements(
			db,
			inputsFor(fixture, customerId),
			TEST_NOW,
		);
		const check = (): Promise<boolean> =>
			hasGrantedEntitlement(
				db,
				customerId,
				fixture.productId,
				ENTITLEMENT_KIND.DESIGN,
			);
		expect(await check()).toBe(false);
		await grantEntitlement(db, created?.id ?? "", TEST_NOW);
		expect(await check()).toBe(true);
		expect(
			await hasGrantedEntitlement(
				db,
				customerId,
				fixture.productId,
				ENTITLEMENT_KIND.SOURCE,
			),
		).toBe(false);
		await revokeEntitlement(db, created?.id ?? "", "refund", TEST_NOW);
		expect(await check()).toBe(false);
	});

	it("claims guest entitlements by email", async (): Promise<void> => {
		const { db, fixture } = await setup();
		await createEntitlements(db, inputsFor(fixture, null), TEST_NOW);
		const customerId = await insertCustomer(db, GUEST_EMAIL);
		expect(
			await claimGuestEntitlements(
				db,
				"GUEST@example.com",
				customerId,
				TEST_NOW,
			),
		).toBe(2);
		expect(await listCustomerEntitlements(db, customerId)).toHaveLength(2);
		expect(
			await claimGuestEntitlements(db, GUEST_EMAIL, customerId, TEST_NOW),
		).toBe(0);
	});
});
