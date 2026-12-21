import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { CUSTOMER_STATUS } from "../constants";
import type { TMarketplaceCustomerSummary } from "../schema/account";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import {
	createCustomer,
	getCustomerByEmail,
	getCustomerById,
	listCustomers,
	markCustomerVerified,
	recordCustomerLogin,
	requireCustomer,
	setCustomerStatus,
	updateCustomerPassword,
	updateCustomerProfile,
} from "./customers";
import { toCustomerSummary } from "./customer-row";

const LATER = TEST_NOW + 1_000;

const emailsOf = (items: TMarketplaceCustomerSummary[]): string[] => [
	...A.map(items, (item: TMarketplaceCustomerSummary): string => item.email),
];

describe("customer repository", (): void => {
	it("creates a customer with a normalised email and finds it case-insensitively", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const customer = await createCustomer(
			db,
			{ email: "Ana@Example.com", name: "Ana", passwordHash: "hash" },
			TEST_NOW,
		);
		expect(customer.email).toBe("ana@example.com");
		expect(customer.status).toBe(CUSTOMER_STATUS.ACTIVE);
		expect(customer.emailVerifiedAt).toBeNull();
		expect(customer.createdAt).toBe(TEST_NOW);
		expect((await getCustomerByEmail(db, "ANA@EXAMPLE.COM"))?.id).toBe(
			customer.id,
		);
		expect((await getCustomerById(db, customer.id))?.name).toBe("Ana");
		expect(await getCustomerById(db, "missing")).toBeNull();
		expect(toCustomerSummary(customer)).not.toHaveProperty("passwordHash");
	});

	it("rejects a duplicate email regardless of case", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		await createCustomer(
			db,
			{ email: "dup@example.com", passwordHash: "hash" },
			TEST_NOW,
		);
		await expect(
			createCustomer(
				db,
				{ email: "dup@example.com", passwordHash: "hash" },
				TEST_NOW,
			),
		).rejects.toThrow(MARKETPLACE_MESSAGE.ERROR.EMAIL_IN_USE);
		await expect(
			createCustomer(
				db,
				{ email: "DUP@Example.COM", passwordHash: "hash" },
				TEST_NOW,
			),
		).rejects.toThrow(MARKETPLACE_MESSAGE.ERROR.EMAIL_IN_USE);
	});

	it("updates profile, password, login and status", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const { id } = await createCustomer(
			db,
			{ email: "edit@example.com", passwordHash: "hash" },
			TEST_NOW,
		);
		expect(
			(await updateCustomerProfile(db, id, { name: " Budi " }, LATER)).name,
		).toBe("Budi");
		const updated = await updateCustomerPassword(db, id, "next", LATER);
		expect(updated.passwordHash).toBe("next");
		expect(updated.updatedAt).toBe(LATER);
		expect((await recordCustomerLogin(db, id, LATER)).lastLoginAt).toBe(LATER);
		expect(
			(await setCustomerStatus(db, id, CUSTOMER_STATUS.DISABLED, LATER)).status,
		).toBe(CUSTOMER_STATUS.DISABLED);
	});

	it("sets the verification time only once", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const { id } = await createCustomer(
			db,
			{ email: "verify@example.com", passwordHash: "hash" },
			TEST_NOW,
		);
		expect((await markCustomerVerified(db, id, TEST_NOW)).emailVerifiedAt).toBe(
			TEST_NOW,
		);
		expect((await markCustomerVerified(db, id, LATER)).emailVerifiedAt).toBe(
			TEST_NOW,
		);
	});

	it("reports a missing customer as not found", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		await expect(requireCustomer(db, "missing")).rejects.toThrow(
			MARKETPLACE_MESSAGE.ERROR.CUSTOMER_NOT_FOUND,
		);
		await expect(
			updateCustomerProfile(db, "missing", { name: "x" }, TEST_NOW),
		).rejects.toThrow(MARKETPLACE_MESSAGE.ERROR.CUSTOMER_NOT_FOUND);
		await expect(markCustomerVerified(db, "missing", TEST_NOW)).rejects.toThrow(
			MARKETPLACE_MESSAGE.ERROR.CUSTOMER_NOT_FOUND,
		);
	});

	it("lists customers with search, status filter and paging", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		await createCustomer(
			db,
			{ email: "a@example.com", name: "Alpha", passwordHash: "hash" },
			TEST_NOW,
		);
		const beta = await createCustomer(
			db,
			{ email: "b@example.com", name: "Beta 100%", passwordHash: "hash" },
			TEST_NOW + 1,
		);
		await createCustomer(
			db,
			{ email: "c@other.com", name: "Gamma", passwordHash: "hash" },
			TEST_NOW + 2,
		);
		await setCustomerStatus(db, beta.id, CUSTOMER_STATUS.DISABLED, LATER);

		const all = await listCustomers(db, {});
		expect(all.total).toBe(3);
		expect(all.page).toBe(1);
		expect(all.pageSize).toBe(25);
		expect(emailsOf(all.items)).toEqual([
			"c@other.com",
			"b@example.com",
			"a@example.com",
		]);
		expect(all.items[0]).not.toHaveProperty("passwordHash");

		expect(
			emailsOf((await listCustomers(db, { search: "EXAMPLE" })).items),
		).toEqual(["b@example.com", "a@example.com"]);
		expect(
			emailsOf((await listCustomers(db, { search: "gam" })).items),
		).toEqual(["c@other.com"]);
		expect(emailsOf((await listCustomers(db, { search: "%" })).items)).toEqual([
			"b@example.com",
		]);
		const disabled = await listCustomers(db, {
			status: CUSTOMER_STATUS.DISABLED,
		});
		expect(disabled.total).toBe(1);
		expect(emailsOf(disabled.items)).toEqual(["b@example.com"]);

		const second = await listCustomers(db, { page: 2, pageSize: 2 });
		expect(second.total).toBe(3);
		expect(emailsOf(second.items)).toEqual(["a@example.com"]);
		await expect(listCustomers(db, { pageSize: 101 })).rejects.toThrow();
	});
});
