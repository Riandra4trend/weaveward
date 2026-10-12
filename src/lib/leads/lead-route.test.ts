import { S } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/leads/route";
import { ERROR_CODE } from "@/lib/http";
import { LEAD_MESSAGE } from "@/messages";
import { CONTENT_TYPE, HTTP_HEADER, HTTP_STATUS } from "@/shared/http";
import { LEAD_FIELD, LEAD_LIMIT } from "./contract";
import { captureLogs, errorOf, leadRequest, VALID_LEAD } from "./test-support";

const LEAD_BODY = JSON.stringify(VALID_LEAD);

describe("POST /api/leads rejections", (): void => {
	it("returns the envelope with a reference that matches X-Request-Id", async (): Promise<void> => {
		captureLogs();
		const response = await POST(
			leadRequest(LEAD_BODY, {
				[HTTP_HEADER.ORIGIN]: "https://attacker.example",
			}),
		);
		const error = await errorOf(response);
		expect(response.status).toBe(HTTP_STATUS.FORBIDDEN);
		expect(error.code).toBe(ERROR_CODE.FORBIDDEN_ORIGIN);
		expect(error.message).toBe(LEAD_MESSAGE.FORBIDDEN_ORIGIN);
		expect(error.reference).toBe(response.headers.get(HTTP_HEADER.REQUEST_ID));
	});

	it("keeps the lead sentences for body problems", async (): Promise<void> => {
		captureLogs();
		const unsupported = await POST(
			leadRequest(LEAD_BODY, {
				[HTTP_HEADER.CONTENT_TYPE]: CONTENT_TYPE.PLAIN_TEXT,
			}),
		);
		expect(unsupported.status).toBe(HTTP_STATUS.UNSUPPORTED_MEDIA_TYPE);
		expect((await errorOf(unsupported)).message).toBe(
			LEAD_MESSAGE.UNSUPPORTED_FORMAT,
		);
		const large = await POST(
			leadRequest(S.repeat("a", LEAD_LIMIT.BODY_BYTES_MAX + 1)),
		);
		expect(large.status).toBe(HTTP_STATUS.PAYLOAD_TOO_LARGE);
		expect((await errorOf(large)).message).toBe(LEAD_MESSAGE.TOO_LARGE);
		const empty = await POST(leadRequest(null));
		expect(empty.status).toBe(HTTP_STATUS.BAD_REQUEST);
		expect((await errorOf(empty)).message).toBe(LEAD_MESSAGE.EMPTY);
		const unreadable = await POST(leadRequest("{not json"));
		expect(unreadable.status).toBe(HTTP_STATUS.BAD_REQUEST);
		expect((await errorOf(unreadable)).message).toBe(LEAD_MESSAGE.UNREADABLE);
	});

	it("rejects a filled honeypot and reports invalid fields", async (): Promise<void> => {
		captureLogs();
		const honeypot = await POST(
			leadRequest(JSON.stringify({ ...VALID_LEAD, website: "spam" })),
		);
		expect(honeypot.status).toBe(HTTP_STATUS.BAD_REQUEST);
		expect((await errorOf(honeypot)).message).toBe(LEAD_MESSAGE.NOT_SUBMITTED);
		const invalid = await POST(
			leadRequest(JSON.stringify({ ...VALID_LEAD, email: "invalid" })),
		);
		const error = await errorOf(invalid);
		expect(invalid.status).toBe(HTTP_STATUS.BAD_REQUEST);
		expect(error.code).toBe(ERROR_CODE.VALIDATION_FAILED);
		expect(error.message).toBe(LEAD_MESSAGE.CHECK_FIELDS);
		expect(error.fields).toStrictEqual({
			[LEAD_FIELD.EMAIL]: LEAD_MESSAGE.EMAIL_INVALID,
		});
	});
});
