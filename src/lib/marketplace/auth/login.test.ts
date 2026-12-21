import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_RATE_LIMIT, MARKETPLACE_SESSION } from "../constants";
import { TEST_NOW } from "../test-database";
import { loginCustomer } from "./login";
import { resolveCustomerSession, SESSION_REFRESH_INTERVAL_MS } from "./session";
import {
	authScenario,
	registerTestCustomer,
	TEST_CUSTOMER,
} from "./test-support";

const WRONG_PASSWORD = "wrong password 1";
const UNKNOWN_EMAIL = "nobody@example.com";
const UNKNOWN_SESSION = "not-a-real-session-token-value";
const ADDRESS_PREFIX = "198.51.100.";
const CREDENTIALS = {
	email: TEST_CUSTOMER.EMAIL,
	password: TEST_CUSTOMER.PASSWORD,
};
const REJECTED = "rejected";

describe("customer login", (): void => {
	it("answers unknown emails and wrong passwords with the same error", async (): Promise<void> => {
		const { deps } = await authScenario();
		await registerTestCustomer(deps);
		const results = await Promise.allSettled([
			loginCustomer(
				deps,
				{ email: UNKNOWN_EMAIL, password: TEST_CUSTOMER.PASSWORD },
				TEST_CUSTOMER.ADDRESS,
				TEST_NOW,
			),
			loginCustomer(
				deps,
				{ email: TEST_CUSTOMER.EMAIL, password: WRONG_PASSWORD },
				TEST_CUSTOMER.ADDRESS,
				TEST_NOW,
			),
		]);
		const reasons = A.map(
			results,
			(result: PromiseSettledResult<unknown>): unknown =>
				result.status === REJECTED ? result.reason : null,
		);
		expect(reasons[0]).toMatchObject({ status: HTTP_STATUS.UNAUTHORIZED });
		expect(reasons[1]).toMatchObject({ status: HTTP_STATUS.UNAUTHORIZED });
		expect((reasons[0] as Error).message).toBe((reasons[1] as Error).message);
	});

	it("rate limits login by email even with the right password", async (): Promise<void> => {
		const { deps } = await authScenario();
		await registerTestCustomer(deps);
		for (const attempt of A.range(1, MARKETPLACE_RATE_LIMIT.LOGIN.MAX)) {
			await expect(
				loginCustomer(
					deps,
					{ email: TEST_CUSTOMER.EMAIL, password: WRONG_PASSWORD },
					`${ADDRESS_PREFIX}${attempt}`,
					TEST_NOW,
				),
			).rejects.toMatchObject({ status: HTTP_STATUS.UNAUTHORIZED });
		}
		await expect(
			loginCustomer(deps, CREDENTIALS, TEST_CUSTOMER.ADDRESS, TEST_NOW),
		).rejects.toMatchObject({
			status: HTTP_STATUS.TOO_MANY_REQUESTS,
		});
		const later = TEST_NOW + MARKETPLACE_RATE_LIMIT.LOGIN.WINDOW_MS + 1;
		const result = await loginCustomer(
			deps,
			CREDENTIALS,
			TEST_CUSTOMER.ADDRESS,
			later,
		);
		expect(result.customer.email).toBe(TEST_CUSTOMER.EMAIL);
	});

	it("rate limits login by client address across emails", async (): Promise<void> => {
		const { deps } = await authScenario();
		for (const attempt of A.range(1, MARKETPLACE_RATE_LIMIT.LOGIN.MAX)) {
			await expect(
				loginCustomer(
					deps,
					{ email: `user${attempt}@example.com`, password: WRONG_PASSWORD },
					TEST_CUSTOMER.ADDRESS,
					TEST_NOW,
				),
			).rejects.toMatchObject({ status: HTTP_STATUS.UNAUTHORIZED });
		}
		await expect(
			loginCustomer(
				deps,
				{ email: UNKNOWN_EMAIL, password: WRONG_PASSWORD },
				TEST_CUSTOMER.ADDRESS,
				TEST_NOW,
			),
		).rejects.toMatchObject({ status: HTTP_STATUS.TOO_MANY_REQUESTS });
	});

	it("extends the session expiry on activity", async (): Promise<void> => {
		const { db, deps } = await authScenario();
		await registerTestCustomer(deps);
		const login = await loginCustomer(
			deps,
			CREDENTIALS,
			TEST_CUSTOMER.ADDRESS,
			TEST_NOW,
		);
		const later = TEST_NOW + SESSION_REFRESH_INTERVAL_MS + 1;
		const session = await resolveCustomerSession(
			db,
			login.session.token,
			later,
		);
		expect(session?.expiresAt).toBe(later + MARKETPLACE_SESSION.LIFETIME_MS);
		expect(await resolveCustomerSession(db, UNKNOWN_SESSION, later)).toBeNull();
	});
});
