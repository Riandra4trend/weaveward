import { afterEach, describe, expect, it, vi } from "vitest";
import { HTTP_STATUS } from "@/shared/http";
import { LEAD_TURNSTILE_ACTION } from "./contract";
import { TURNSTILE_OUTCOME, verifyTurnstile } from "./turnstile";

const TOKEN = "turnstile-test-token";
const ADDRESS = "192.0.2.20";
const SECRET = "turnstile-test-secret";

const respondWith = (body: unknown, status: number = HTTP_STATUS.OK): void => {
	vi.stubGlobal(
		"fetch",
		vi.fn(
			(): Promise<Response> => Promise.resolve(Response.json(body, { status })),
		),
	);
};

describe("Turnstile verification", (): void => {
	afterEach((): void => {
		vi.unstubAllGlobals();
	});

	it("passes without a secret and fails without a token", async (): Promise<void> => {
		expect((await verifyTurnstile(TOKEN, ADDRESS, undefined)).outcome).toBe(
			TURNSTILE_OUTCOME.NOT_CONFIGURED,
		);
		expect((await verifyTurnstile("", ADDRESS, SECRET)).outcome).toBe(
			TURNSTILE_OUTCOME.MISSING_TOKEN,
		);
	});

	it("accepts only a successful check for the contact action", async (): Promise<void> => {
		respondWith({ success: true, action: LEAD_TURNSTILE_ACTION });
		expect((await verifyTurnstile(TOKEN, ADDRESS, SECRET)).outcome).toBe(
			TURNSTILE_OUTCOME.PASSED,
		);
		respondWith({ success: true, action: "login" });
		expect(await verifyTurnstile(TOKEN, ADDRESS, SECRET)).toStrictEqual({
			outcome: TURNSTILE_OUTCOME.REJECTED,
			providerStatus: HTTP_STATUS.OK,
			errorCodes: ["action-mismatch"],
		});
		respondWith({ success: false, "error-codes": ["timeout-or-duplicate"] });
		expect(
			(await verifyTurnstile(TOKEN, ADDRESS, SECRET)).errorCodes,
		).toStrictEqual(["timeout-or-duplicate"]);
	});

	it("treats an unreachable provider as a failed check", async (): Promise<void> => {
		vi.stubGlobal(
			"fetch",
			vi.fn((): Promise<Response> => Promise.reject(new TypeError("offline"))),
		);
		const verdict = await verifyTurnstile(TOKEN, ADDRESS, SECRET);
		expect(verdict.outcome).toBe(TURNSTILE_OUTCOME.UNREACHABLE);
		expect(verdict.error).toBeInstanceOf(TypeError);
	});
});
