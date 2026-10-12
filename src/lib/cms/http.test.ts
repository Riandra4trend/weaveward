import { expect, test } from "vitest";
import { GET as listRoute } from "@/app/api/admin/articles/route";
import { ERROR_CODE } from "@/lib/http";
import { CMS_MESSAGE } from "@/messages";
import { HTTP_HEADER, HTTP_STATUS } from "@/shared/http";
import { CMS_API_ROUTE } from "./api-route";
import { cmsContext, cmsRoute } from "./http";
import { CMS_LOG_EVENT } from "./log-event";
import {
	captureConsole,
	cmsRequest,
	TEST_ORIGIN,
	withCmsFixture,
} from "./test-support";

const HIDDEN_CAUSE = "disk quota exceeded at /private/state.json";

const VARY_COOKIE = "Cookie";

test("CMS errors use the shared envelope with private headers and a request reference", (): Promise<void> =>
	withCmsFixture(async (): Promise<void> => {
		const response = await listRoute(cmsRequest(CMS_API_ROUTE.ARTICLES));
		const body = await response.json();
		expect(response.status).toBe(HTTP_STATUS.UNAUTHORIZED);
		expect(body.error.code).toBe(ERROR_CODE.UNAUTHORIZED);
		expect(body.error.message).toBe(CMS_MESSAGE.ERROR.SIGN_IN_REQUIRED);
		expect(body.error.reference).toBe(
			response.headers.get(HTTP_HEADER.REQUEST_ID),
		);
		expect(response.headers.get(HTTP_HEADER.CACHE_CONTROL)).toMatch(
			/private, no-store/,
		);
		expect(response.headers.get(HTTP_HEADER.ROBOTS_TAG)).toMatch(/noindex/);
		expect(response.headers.get(HTTP_HEADER.VARY)).toBe(VARY_COOKIE);
	}));

test("unexpected failures become the CMS 503 and log their cause without exposing it", async (): Promise<void> => {
	const readLogs = captureConsole();
	const context = cmsContext(
		CMS_API_ROUTE.ARTICLES,
		new Request(`${TEST_ORIGIN}${CMS_API_ROUTE.ARTICLES}`),
	);
	const response = await cmsRoute(context, async (): Promise<Response> => {
		throw new Error(HIDDEN_CAUSE);
	});
	const text = await response.text();
	expect(response.status).toBe(HTTP_STATUS.SERVICE_UNAVAILABLE);
	expect(JSON.parse(text).error.code).toBe(ERROR_CODE.SERVICE_UNAVAILABLE);
	expect(JSON.parse(text).error.message).toBe(CMS_MESSAGE.ERROR.UNAVAILABLE);
	expect(text).not.toContain(HIDDEN_CAUSE);
	expect(response.headers.get(HTTP_HEADER.ROBOTS_TAG)).toMatch(/noindex/);
	const logs = readLogs();
	expect(logs).toContain(CMS_LOG_EVENT.STORAGE_UNAVAILABLE);
	expect(logs).toContain(HIDDEN_CAUSE);
	expect(logs).toContain(context.requestId);
});
