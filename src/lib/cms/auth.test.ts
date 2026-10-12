import { readFile } from "node:fs/promises";
import path from "node:path";
import { expect, test } from "vitest";
import {
	POST as createRoute,
	GET as listRoute,
} from "@/app/api/admin/articles/route";
import { PUT as updateRoute } from "@/app/api/admin/articles/[id]/route";
import { POST as loginRoute } from "@/app/api/admin/login/route";
import { readJsonBody } from "@/lib/http";
import { CONTENT_TYPE, HTTP_HEADER, HTTP_STATUS } from "@/shared/http";
import { CMS_API_ROUTE, cmsArticleApiPath } from "./api-route";
import { cmsRequestCookie } from "./auth/cookie";
import { base64url } from "./auth/encoding";
import { loginCms, logoutCms } from "./auth/login";
import { verifyCmsSession } from "./auth/session";
import { ECmsError } from "./error";
import { requireCmsOrigin } from "./origin";
import {
	cmsRequest,
	isAppErrorWith,
	required,
	segment,
	TEST_ARTICLE,
	TEST_METHOD,
	TEST_ORIGIN,
	TEST_PASSWORD,
	TEST_SECRET,
	testContext,
	withCmsFixture,
} from "./test-support";

const ATTACKER_ORIGIN = "https://attacker.example";
const STATE_FILE = "state.json";
const LOOPBACK_ADDRESS = "127.0.0.1";
const OVERSIZED_FIELD = "x";
const OVERSIZED_LENGTH = 5000;
const SMALL_LIMIT = 4096;
const SESSION_LIFETIME = 28_800_000;
const HMAC = { name: "HMAC", hash: "SHA-256" } as const;
const RAW_KEY = "raw";
const SIGN_USAGE: KeyUsage[] = ["sign"];
const UTF8 = "utf8";
const SEPARATOR = ".";
const TAMPER = "x";
const ROOT = "/";

const encode = (value: string): Uint8Array<ArrayBuffer> =>
	new TextEncoder().encode(value);

const expiredToken = async (): Promise<string> => {
	const claims = { id: crypto.randomUUID(), iat: 0, exp: SESSION_LIFETIME };
	const payload = base64url(encode(JSON.stringify(claims)));
	const key = await crypto.subtle.importKey(
		RAW_KEY,
		encode(TEST_SECRET),
		HMAC,
		false,
		SIGN_USAGE,
	);
	const signature = base64url(
		new Uint8Array(await crypto.subtle.sign(HMAC.name, key, encode(payload))),
	);
	return `${payload}${SEPARATOR}${signature}`;
};

const attackerLogin = (): Request =>
	new Request(`${TEST_ORIGIN}${CMS_API_ROUTE.LOGIN}`, {
		method: TEST_METHOD.POST,
		headers: {
			[HTTP_HEADER.ORIGIN]: ATTACKER_ORIGIN,
			[HTTP_HEADER.CONTENT_TYPE]: CONTENT_TYPE.JSON,
		},
		body: JSON.stringify({ password: TEST_PASSWORD }),
	});

test("server authorization, signed/revocable sessions, origin and bounded bodies", (): Promise<void> =>
	withCmsFixture(async (directory): Promise<void> => {
		const articles = CMS_API_ROUTE.ARTICLES;
		const anonymous = await listRoute(cmsRequest(articles));
		expect(anonymous.status).toBe(HTTP_STATUS.UNAUTHORIZED);
		expect((await loginRoute(attackerLogin())).status).toBe(
			HTTP_STATUS.FORBIDDEN,
		);
		const signed = await loginCms(
			cmsRequest(CMS_API_ROUTE.LOGIN, TEST_METHOD.POST),
			TEST_PASSWORD,
			testContext(),
		);
		expect(await verifyCmsSession(signed.token)).toBeTruthy();
		expect(await verifyCmsSession(`${signed.token}${TAMPER}`)).toBe(null);
		const listed = await listRoute(
			cmsRequest(articles, TEST_METHOD.GET, undefined, signed.token),
		);
		expect(listed.status).toBe(HTTP_STATUS.OK);
		expect(listed.headers.get(HTTP_HEADER.CACHE_CONTROL)).toMatch(
			/private, no-store/,
		);
		expect(listed.headers.get(HTTP_HEADER.ROBOTS_TAG)).toMatch(/noindex/);
		const saved = await createRoute(
			cmsRequest(articles, TEST_METHOD.POST, TEST_ARTICLE, signed.token),
		);
		expect(saved.status).toBe(HTTP_STATUS.CREATED);
		const draft = required((await saved.json()).article);
		const stale = await updateRoute(
			cmsRequest(
				cmsArticleApiPath(draft.id),
				TEST_METHOD.PUT,
				{ ...draft, version: 0 },
				signed.token,
			),
			segment(draft.id),
		);
		expect(stale.status).toBe(HTTP_STATUS.CONFLICT);
		const unsigned = new Request(`${TEST_ORIGIN}${articles}`, {
			method: TEST_METHOD.POST,
		});
		expect((): void => requireCmsOrigin(unsigned)).toThrow(ECmsError);
		const oversized = cmsRequest(CMS_API_ROUTE.LOGIN, TEST_METHOD.POST, {
			data: OVERSIZED_FIELD.repeat(OVERSIZED_LENGTH),
		});
		await expect(readJsonBody(oversized, SMALL_LIMIT)).rejects.toSatisfy(
			isAppErrorWith(HTTP_STATUS.PAYLOAD_TOO_LARGE),
		);
		expect(await verifyCmsSession(await expiredToken())).toBe(null);
		await logoutCms(
			cmsRequest(CMS_API_ROUTE.LOGOUT, TEST_METHOD.POST, {}, signed.token),
			testContext(),
		);
		expect(await verifyCmsSession(signed.token)).toBe(null);
		const cookieRequest = cmsRequest(
			ROOT,
			TEST_METHOD.GET,
			undefined,
			signed.token,
		);
		expect(cmsRequestCookie(cookieRequest)).toBe(signed.token);
		const state = await readFile(path.join(directory, STATE_FILE), UTF8);
		expect(state.includes(TEST_PASSWORD)).toBe(false);
		expect(state.includes(LOOPBACK_ADDRESS)).toBe(false);
	}));
