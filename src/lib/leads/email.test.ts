import { S } from "@mobily/ts-belt";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HTTP_STATUS } from "@/shared/http";
import { allEmailsSent, sendLeadEmails } from "./email";
import { LEAD_ERROR_NAME } from "./errors";
import { LEAD_LOG_EVENT } from "./log-event";
import { LEAD_STATUS, leadSchema, type TStoredLead } from "./schema";
import { captureLogs, loggedText, VALID_LEAD } from "./test-support";

const REQUEST_ID = "email-test-request";
const PROVIDER_ERROR = "validation_error";
const EMAIL_ENV = {
	RESEND_API_KEY: "resend-test-key",
	LEAD_EMAIL_FROM: "Weaveward <enquiries@weaveward.example>",
	LEAD_NOTIFICATION_EMAIL: "team@weaveward.example",
};

const storedLead = (): TStoredLead => ({
	...leadSchema.parse(VALID_LEAD),
	id: "lead-reference",
	createdAt: Date.now(),
	status: LEAD_STATUS.NEW,
	ipHash: "hash",
});

describe("lead email delivery", (): void => {
	afterEach((): void => {
		vi.unstubAllGlobals();
	});

	it("skips delivery when email is not configured", async (): Promise<void> => {
		const report = await sendLeadEmails(storedLead(), {}, REQUEST_ID);
		expect(report).toStrictEqual({ attempted: 0, delivered: 0 });
		expect(allEmailsSent(report)).toBe(false);
	});

	it("logs the provider status and error name without personal data", async (): Promise<void> => {
		const logs = captureLogs();
		vi.stubGlobal(
			"fetch",
			vi.fn(
				(): Promise<Response> =>
					Promise.resolve(
						Response.json(
							{ name: PROVIDER_ERROR, message: `Invalid ${VALID_LEAD.email}` },
							{ status: HTTP_STATUS.BAD_REQUEST },
						),
					),
			),
		);
		const report = await sendLeadEmails(storedLead(), EMAIL_ENV, REQUEST_ID);
		expect(report).toStrictEqual({ attempted: 2, delivered: 0 });
		const text = loggedText(logs);
		expect(S.includes(text, LEAD_LOG_EVENT.EMAIL_FAILED)).toBe(true);
		expect(S.includes(text, LEAD_ERROR_NAME.EMAIL_REJECTED)).toBe(true);
		expect(S.includes(text, PROVIDER_ERROR)).toBe(true);
		expect(S.includes(text, String(HTTP_STATUS.BAD_REQUEST))).toBe(true);
		expect(S.includes(text, VALID_LEAD.email)).toBe(false);
		expect(S.includes(text, EMAIL_ENV.RESEND_API_KEY)).toBe(false);
	});

	it("reports a network failure by error name and counts delivered emails", async (): Promise<void> => {
		const logs = captureLogs();
		const fetchMock = vi
			.fn()
			.mockResolvedValueOnce(new Response(null, { status: HTTP_STATUS.OK }))
			.mockRejectedValueOnce(new TypeError("fetch failed"));
		vi.stubGlobal("fetch", fetchMock);
		const report = await sendLeadEmails(storedLead(), EMAIL_ENV, REQUEST_ID);
		expect(report).toStrictEqual({ attempted: 2, delivered: 1 });
		expect(allEmailsSent(report)).toBe(false);
		expect(S.includes(loggedText(logs), TypeError.name)).toBe(true);
	});
});
