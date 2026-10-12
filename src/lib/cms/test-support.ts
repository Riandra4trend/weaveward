import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { A } from "@mobily/ts-belt";
import { expect, type MockInstance, vi } from "vitest";
import { EAppError, requestContext, type TRequestContext } from "@/lib/http";
import { CONTENT_TYPE, HTTP_HEADER, type THttpStatus } from "@/shared/http";
import { CMS_API_ROUTE } from "./api-route";
import { hashCmsPassword } from "./auth/password";
import {
	CMS_ARTICLE_STATUS,
	CMS_COOKIE_NAME,
	CMS_MEDIA_FIELD,
	CMS_MEDIA_MIME,
} from "./constants";
import { ECmsError } from "./error";

export const TEST_ORIGIN = "http://localhost:3000";

export const TEST_PASSWORD = "test-only-owner-password-1234";

export const TEST_SECRET =
	"test-only-session-secret-with-at-least-32-characters";

export const TEST_METHOD = {
	GET: "GET",
	POST: "POST",
	PUT: "PUT",
	DELETE: "DELETE",
} as const;

export type TTestMethod = (typeof TEST_METHOD)[keyof typeof TEST_METHOD];

export type TTestSegment = {
	params: Promise<{ id: string }>;
};

export const TEST_ARTICLE = {
	title: "A useful engineering guide",
	slug: "cms-test-guide",
	bodyMarkdown:
		"## A real guide\n\nUseful engineering text with enough content for an article.",
	excerpt: "A practical guide to shipping useful software.",
	category: "Engineering",
	tags: ["Testing"],
	service: "web-apps",
	thumbnail: "",
	thumbnailAlt: "",
	metaTitle: "",
	metaDescription: "",
	status: CMS_ARTICLE_STATUS.DRAFT,
	topicYear: 2025,
};

const ENV_KEY = {
	DATA_DIR: "CMS_DATA_DIR",
	PASSWORD_HASH: "CMS_PASSWORD_HASH",
	SESSION_SECRET: "CMS_SESSION_SECRET",
	TRUST_PROXY: "TRUST_PROXY",
} as const;

const TEST_ROUTE = "/test/cms";
const TEMP_PREFIX = "weaveward-cms-";
const IMAGE_NAME = "image.png";
const BASE64 = "base64";
const PNG_BASE64 =
	"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+XhioAAAAASUVORK5CYII=";

export const testContext = (): TRequestContext =>
	requestContext(TEST_ROUTE, new Request(TEST_ORIGIN));

export const cmsRequest = (
	url: string,
	method: TTestMethod = TEST_METHOD.GET,
	body?: unknown,
	token?: string,
): Request =>
	new Request(`${TEST_ORIGIN}${url}`, {
		method,
		headers: {
			[HTTP_HEADER.ORIGIN]: TEST_ORIGIN,
			[HTTP_HEADER.CONTENT_TYPE]: CONTENT_TYPE.JSON,
			...(token ? { [HTTP_HEADER.COOKIE]: `${CMS_COOKIE_NAME}=${token}` } : {}),
		},
		...(body !== undefined ? { body: JSON.stringify(body) } : {}),
	});

export const segment = (id: string): TTestSegment => ({
	params: Promise.resolve({ id }),
});

export const pngFile = (): File =>
	new File([Uint8Array.from(Buffer.from(PNG_BASE64, BASE64))], IMAGE_NAME, {
		type: CMS_MEDIA_MIME.PNG,
	});

export const uploadRequest = (file: File): Request => {
	const form = new FormData();
	form.set(CMS_MEDIA_FIELD, file);
	return new Request(`${TEST_ORIGIN}${CMS_API_ROUTE.MEDIA}`, {
		method: TEST_METHOD.POST,
		body: form,
	});
};

export const required = <T>(value: T | null | undefined): T => {
	expect(value).toBeTruthy();
	return value as T;
};

export const isCmsError =
	(status: THttpStatus): ((error: unknown) => boolean) =>
	(error: unknown): boolean =>
		error instanceof ECmsError && error.status === status;

export const isAppErrorWith =
	(status: THttpStatus): ((error: unknown) => boolean) =>
	(error: unknown): boolean =>
		error instanceof EAppError && error.status === status;

export const thrownBy = (run: () => void): unknown => {
	try {
		run();
		return undefined;
	} catch (error) {
		return error;
	}
};

export const captureConsole = (): (() => string) => {
	const spies: MockInstance[] = [
		vi.spyOn(console, "error").mockImplementation((): void => undefined),
		vi.spyOn(console, "warn").mockImplementation((): void => undefined),
		vi.spyOn(console, "info").mockImplementation((): void => undefined),
		vi.spyOn(console, "debug").mockImplementation((): void => undefined),
	];
	return (): string =>
		JSON.stringify(A.map(spies, (spy): unknown[][] => spy.mock.calls));
};

export const withCmsFixture = async (
	run: (directory: string) => Promise<void>,
): Promise<void> => {
	const directory = await mkdtemp(path.join(os.tmpdir(), TEMP_PREFIX));
	vi.stubEnv(ENV_KEY.DATA_DIR, directory);
	vi.stubEnv(ENV_KEY.PASSWORD_HASH, await hashCmsPassword(TEST_PASSWORD));
	vi.stubEnv(ENV_KEY.SESSION_SECRET, TEST_SECRET);
	vi.stubEnv(ENV_KEY.TRUST_PROXY, undefined);
	try {
		await run(directory);
	} finally {
		vi.unstubAllEnvs();
		await rm(directory, { recursive: true, force: true });
	}
};
