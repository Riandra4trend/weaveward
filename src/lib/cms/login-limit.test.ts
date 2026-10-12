import { A } from "@mobily/ts-belt";
import { expect, test } from "vitest";
import { POST as loginRoute } from "@/app/api/admin/login/route";
import { HTTP_HEADER, HTTP_STATUS } from "@/shared/http";
import { CMS_API_ROUTE } from "./api-route";
import { CMS_LOGIN_LIMIT } from "./constants";
import { CMS_HEADER } from "./http";
import { CMS_LOG_EVENT } from "./log-event";
import { createLocalCmsStore } from "./store";
import {
	captureConsole,
	cmsRequest,
	TEST_METHOD,
	TEST_PASSWORD,
	withCmsFixture,
} from "./test-support";

const CLIENT_HASH = "hashed-test-client";
const WRONG_PASSWORD = "an-incorrect-test-password";
const CONCURRENT_ATTEMPTS = 12;

const loginWith = (password: string): Promise<Response> =>
	loginRoute(cmsRequest(CMS_API_ROUTE.LOGIN, TEST_METHOD.POST, { password }));

test("login limit persists and reserves atomically before password work", (): Promise<void> =>
	withCmsFixture(async (directory): Promise<void> => {
		const now = Date.now();
		const reservations = await Promise.all(
			A.makeWithIndex(
				CONCURRENT_ATTEMPTS,
				(): Promise<boolean> =>
					createLocalCmsStore(directory).reserveLogin(CLIENT_HASH, now),
			),
		);
		expect(A.filter(reservations, Boolean).length).toBe(
			CMS_LOGIN_LIMIT.PER_CLIENT,
		);
		expect(
			await createLocalCmsStore(directory).reserveLogin(CLIENT_HASH, now + 1),
		).toBe(false);
		expect(
			await createLocalCmsStore(directory).reserveLogin(
				CLIENT_HASH,
				now + CMS_LOGIN_LIMIT.WINDOW_MS + 1,
			),
		).toBe(true);
	}));

test("wrong passwords cannot establish sessions and HTTP sign-in limiting is durable", (): Promise<void> =>
	withCmsFixture(async (): Promise<void> => {
		const readLogs = captureConsole();
		const attempts = A.makeWithIndex(
			CMS_LOGIN_LIMIT.PER_CLIENT,
			(index): number => index,
		);
		for (const _attempt of attempts) {
			const response = await loginWith(WRONG_PASSWORD);
			expect(response.status).toBe(HTTP_STATUS.UNAUTHORIZED);
			expect(response.headers.get(CMS_HEADER.SET_COOKIE)).toBe(null);
		}
		const limited = await loginWith(TEST_PASSWORD);
		expect(limited.status).toBe(HTTP_STATUS.TOO_MANY_REQUESTS);
		expect(limited.headers.get(HTTP_HEADER.RETRY_AFTER)).toBe(
			String(CMS_LOGIN_LIMIT.WINDOW_SECONDS),
		);
		const logs = readLogs();
		expect(logs).toContain(CMS_LOG_EVENT.LOGIN_FAILED);
		expect(logs).toContain(CMS_LOG_EVENT.LOGIN_RATE_LIMITED);
		expect(logs).not.toContain(WRONG_PASSWORD);
		expect(logs).not.toContain(TEST_PASSWORD);
	}));
