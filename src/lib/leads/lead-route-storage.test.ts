import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { A, S } from "@mobily/ts-belt";
import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/leads/route";
import { LEAD_MESSAGE } from "@/messages";
import { HTTP_HEADER, HTTP_STATUS } from "@/shared/http";
import { LEAD_RATE_LIMIT } from "./contract";
import { LEAD_SETTING, type TLeadRunResult } from "./environment";
import { LEAD_LOG_EVENT } from "./log-event";
import {
	captureLogs,
	clearCloudflareEnvironment,
	errorOf,
	fakeDatabase,
	leadRequest,
	loggedText,
	VALID_LEAD,
	useCloudflareEnvironment,
} from "./test-support";

const CLIENT_ADDRESS = "192.0.2.10";
const SALT = "route-test-salt";
const RAY = "8c1f2e3a4b5c6d7e-SIN";
const LEAD_BODY = JSON.stringify(VALID_LEAD);
const CLOUDFLARE_HEADERS = {
	[HTTP_HEADER.CF_CONNECTING_IP]: CLIENT_ADDRESS,
	[HTTP_HEADER.CF_RAY]: RAY,
};
const PERSONAL_DATA: readonly string[] = [
	VALID_LEAD.name,
	VALID_LEAD.company,
	VALID_LEAD.email,
	VALID_LEAD.whatsapp,
	VALID_LEAD.message,
	CLIENT_ADDRESS,
	SALT,
];

const expectNoPersonalData = (logs: string): void => {
	A.forEach(PERSONAL_DATA, (value: string): void => {
		expect(S.includes(logs, value), value).toBe(false);
	});
};

describe("POST /api/leads storage", (): void => {
	afterEach((): void => {
		clearCloudflareEnvironment();
		vi.unstubAllEnvs();
	});

	it("saves a lead locally and logs it without personal data", async (): Promise<void> => {
		const directory = await mkdtemp(join(tmpdir(), "weaveward-route-"));
		vi.stubEnv("LEADS_DATA_DIR", directory);
		const logs = captureLogs();
		try {
			const response = await POST(leadRequest(LEAD_BODY));
			const body = await response.json();
			expect(response.status).toBe(HTTP_STATUS.CREATED);
			expect(body).toStrictEqual({
				saved: true,
				reference: expect.any(String),
				emailsSent: false,
			});
			const stored = JSON.parse(
				await readFile(join(directory, `${body.reference}.json`), "utf8"),
			);
			expect(stored.name).toBe(VALID_LEAD.name);
			const text = loggedText(logs);
			expect(S.includes(text, LEAD_LOG_EVENT.RECEIVED)).toBe(true);
			expect(S.includes(text, LEAD_LOG_EVENT.SAVED)).toBe(true);
			expect(S.includes(text, body.reference)).toBe(true);
			expectNoPersonalData(text);
		} finally {
			await rm(directory, { recursive: true, force: true });
		}
	});

	it("fails closed and names the missing setting", async (): Promise<void> => {
		useCloudflareEnvironment({ LEAD_IP_SALT: SALT });
		const logs = captureLogs();
		const response = await POST(leadRequest(LEAD_BODY, CLOUDFLARE_HEADERS));
		const error = await errorOf(response);
		expect(response.status).toBe(HTTP_STATUS.SERVICE_UNAVAILABLE);
		expect(error.message).toBe(LEAD_MESSAGE.SAVE_UNAVAILABLE);
		expect(error.reference).toBe(RAY);
		const text = loggedText(logs);
		expect(S.includes(text, LEAD_LOG_EVENT.CONFIGURATION_INVALID)).toBe(true);
		expect(S.includes(text, LEAD_SETTING.LEADS_DB)).toBe(true);
		expectNoPersonalData(text);
	});

	it("reports a storage failure and a rate limit from D1", async (): Promise<void> => {
		const logs = captureLogs();
		useCloudflareEnvironment({
			LEAD_IP_SALT: SALT,
			LEADS_DB: fakeDatabase(
				(): Promise<TLeadRunResult> =>
					Promise.reject(new Error("D1 is unavailable")),
			),
		});
		const failed = await POST(leadRequest(LEAD_BODY, CLOUDFLARE_HEADERS));
		expect(failed.status).toBe(HTTP_STATUS.SERVICE_UNAVAILABLE);
		expect((await errorOf(failed)).message).toBe(LEAD_MESSAGE.SAVE_UNAVAILABLE);
		useCloudflareEnvironment({
			LEAD_IP_SALT: SALT,
			LEADS_DB: fakeDatabase(
				(): Promise<TLeadRunResult> =>
					Promise.resolve({ meta: { changes: 0 } }),
			),
		});
		const limited = await POST(leadRequest(LEAD_BODY, CLOUDFLARE_HEADERS));
		expect(limited.status).toBe(HTTP_STATUS.TOO_MANY_REQUESTS);
		expect(limited.headers.get(HTTP_HEADER.RETRY_AFTER)).toBe(
			String(LEAD_RATE_LIMIT.RETRY_AFTER_SECONDS),
		);
		expect((await errorOf(limited)).message).toBe(LEAD_MESSAGE.RATE_LIMITED);
		const text = loggedText(logs);
		expect(S.includes(text, LEAD_LOG_EVENT.STORAGE_FAILED)).toBe(true);
		expect(S.includes(text, LEAD_LOG_EVENT.RATE_LIMITED)).toBe(true);
		expectNoPersonalData(text);
	});

	it("refuses to guess the client address on Cloudflare", async (): Promise<void> => {
		const logs = captureLogs();
		useCloudflareEnvironment({
			LEAD_IP_SALT: SALT,
			LEADS_DB: fakeDatabase(
				(): Promise<TLeadRunResult> =>
					Promise.resolve({ meta: { changes: 1 } }),
			),
		});
		const response = await POST(leadRequest(LEAD_BODY));
		expect(response.status).toBe(HTTP_STATUS.SERVICE_UNAVAILABLE);
		expect((await errorOf(response)).message).toBe(
			LEAD_MESSAGE.FORM_UNAVAILABLE,
		);
		expect(
			S.includes(loggedText(logs), LEAD_LOG_EVENT.CLIENT_ADDRESS_MISSING),
		).toBe(true);
	});
});
