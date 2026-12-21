import { describe, expect, it } from "vitest";
import { HTTP_STATUS } from "@/shared/http";
import {
	EMAIL_TEMPLATE,
	MARKETPLACE_TOKEN_LIFETIME_MS,
	PURCHASE_OPTION,
} from "../constants";
import {
	createTestOrder,
	seedFileProduct,
	testStorage,
} from "../fulfilment/test-support";
import { getCustomerByEmail } from "../repository/customers";
import { getOrderById } from "../repository/orders";
import { TEST_NOW } from "../test-database";
import { loginCustomer } from "./login";
import { requestPasswordReset, resetCustomerPassword } from "./reset";
import { resolveCustomerSession } from "./session";
import {
	authScenario,
	lastEmailToken,
	registerTestCustomer,
	TEST_CUSTOMER,
} from "./test-support";
import { verifyCustomerEmail } from "./verify";

const NEW_PASSWORD = "brand new secret 7";
const BAD_REQUEST = { status: HTTP_STATUS.BAD_REQUEST };
const CREDENTIALS = {
	email: TEST_CUSTOMER.EMAIL,
	password: TEST_CUSTOMER.PASSWORD,
};

describe("verification and reset tokens", (): void => {
	it("verifies once with a single-use token and claims guest orders", async (): Promise<void> => {
		const { db, mailer, deps } = await authScenario();
		const storage = await testStorage();
		const product = await seedFileProduct(db, storage, "atlas", {
			designBytes: 10,
			sourceBytes: null,
			uploadDesign: true,
			uploadSource: false,
		});
		const guest = await createTestOrder(
			db,
			product,
			PURCHASE_OPTION.DESIGN,
			TEST_CUSTOMER.EMAIL,
			null,
			true,
		);
		await registerTestCustomer(deps);
		const token = lastEmailToken(mailer.sent, EMAIL_TEMPLATE.VERIFY_EMAIL);
		expect(token).not.toBe("");
		const result = await verifyCustomerEmail(deps, token, TEST_NOW + 1);
		expect(result.customer.emailVerifiedAt).toBe(TEST_NOW + 1);
		expect((await getOrderById(db, guest.id))?.customerId).toBe(
			result.customer.id,
		);
		expect(
			await resolveCustomerSession(db, result.session.token, TEST_NOW + 2),
		).not.toBeNull();
		await expect(
			verifyCustomerEmail(deps, token, TEST_NOW + 3),
		).rejects.toMatchObject(BAD_REQUEST);
	});

	it("rejects a verification token after 24 hours", async (): Promise<void> => {
		const { mailer, deps } = await authScenario();
		await registerTestCustomer(deps);
		const token = lastEmailToken(mailer.sent, EMAIL_TEMPLATE.VERIFY_EMAIL);
		const late = TEST_NOW + MARKETPLACE_TOKEN_LIFETIME_MS.VERIFY + 1;
		await expect(verifyCustomerEmail(deps, token, late)).rejects.toMatchObject(
			BAD_REQUEST,
		);
	});

	it("does not reveal or duplicate an existing account on register", async (): Promise<void> => {
		const { db, deps } = await authScenario();
		await registerTestCustomer(deps);
		await expect(
			registerTestCustomer(deps, TEST_NOW + 1),
		).resolves.toBeUndefined();
		expect((await getCustomerByEmail(db, TEST_CUSTOMER.EMAIL))?.name).toBe(
			TEST_CUSTOMER.NAME,
		);
	});

	it("resets the password once and signs out every session", async (): Promise<void> => {
		const { db, mailer, deps } = await authScenario();
		await registerTestCustomer(deps);
		const login = await loginCustomer(
			deps,
			CREDENTIALS,
			TEST_CUSTOMER.ADDRESS,
			TEST_NOW,
		);
		await requestPasswordReset(
			deps,
			{ email: TEST_CUSTOMER.EMAIL },
			TEST_CUSTOMER.ADDRESS,
			TEST_NOW,
		);
		const token = lastEmailToken(mailer.sent, EMAIL_TEMPLATE.RESET_PASSWORD);
		await resetCustomerPassword(
			deps,
			{ token, password: NEW_PASSWORD },
			TEST_NOW + 1,
		);
		expect(
			await resolveCustomerSession(db, login.session.token, TEST_NOW + 2),
		).toBeNull();
		await expect(
			resetCustomerPassword(
				deps,
				{ token, password: NEW_PASSWORD },
				TEST_NOW + 3,
			),
		).rejects.toMatchObject(BAD_REQUEST);
		await expect(
			loginCustomer(
				deps,
				{ email: TEST_CUSTOMER.EMAIL, password: NEW_PASSWORD },
				TEST_CUSTOMER.ADDRESS,
				TEST_NOW + 4,
			),
		).resolves.toBeTruthy();
	});

	it("rejects a reset token after 1 hour", async (): Promise<void> => {
		const { mailer, deps } = await authScenario();
		await registerTestCustomer(deps);
		await requestPasswordReset(
			deps,
			{ email: TEST_CUSTOMER.EMAIL },
			TEST_CUSTOMER.ADDRESS,
			TEST_NOW,
		);
		const token = lastEmailToken(mailer.sent, EMAIL_TEMPLATE.RESET_PASSWORD);
		const late = TEST_NOW + MARKETPLACE_TOKEN_LIFETIME_MS.RESET + 1;
		await expect(
			resetCustomerPassword(deps, { token, password: NEW_PASSWORD }, late),
		).rejects.toMatchObject(BAD_REQUEST);
	});
});
