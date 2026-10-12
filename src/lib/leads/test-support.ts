import { A, D } from "@mobily/ts-belt";
import { type MockInstance, vi } from "vitest";
import { SERVICE_SLUG } from "@/content/types";
import { LOG_LEVEL, type TLogLevel } from "@/lib/logger";
import { CONTENT_TYPE, HTTP_HEADER } from "@/shared/http";
import { ROUTE } from "@/shared/routes";
import { LEAD_BUDGET, LEAD_HTTP_METHOD } from "./contract";
import type {
	TLeadDatabase,
	TLeadEnvironment,
	TLeadRunResult,
	TLeadStatement,
} from "./environment";

export type TLogCapture = readonly MockInstance[];

export const TEST_SITE_ORIGIN = "https://weaveward.example";

export const VALID_LEAD = {
	name: "Test Prospect",
	company: "Test Company",
	email: "test@example.com",
	whatsapp: "+62 812 3456 7890",
	service: SERVICE_SLUG.WEB_APPS,
	budget: LEAD_BUDGET.NOT_SURE,
	message: "We need a customer portal for our team.",
	consent: true,
};

const CLOUDFLARE_CONTEXT = Symbol.for("__cloudflare-context__");
const LINE_BREAK = "\n";

export const leadRequest = (
	body: string | null,
	headers: Record<string, string> = {},
): Request =>
	new Request(`${TEST_SITE_ORIGIN}${ROUTE.API_LEADS}`, {
		method: LEAD_HTTP_METHOD.POST,
		headers: {
			[HTTP_HEADER.ORIGIN]: TEST_SITE_ORIGIN,
			[HTTP_HEADER.CONTENT_TYPE]: CONTENT_TYPE.JSON,
			...headers,
		},
		body,
	});

export const captureLogs = (): TLogCapture =>
	A.map(
		D.values(LOG_LEVEL),
		(level: TLogLevel): MockInstance =>
			vi.spyOn(console, level).mockImplementation((): void => undefined),
	);

export const loggedText = (capture: TLogCapture): string =>
	A.join(
		A.map(capture, (spy: MockInstance): string =>
			JSON.stringify(spy.mock.calls),
		),
		LINE_BREAK,
	);

export const errorOf = async (
	response: Response,
): Promise<Record<string, unknown>> => {
	const body = await response.json();
	return body.error;
};

export const useCloudflareEnvironment = (env: TLeadEnvironment): void => {
	Reflect.set(globalThis, CLOUDFLARE_CONTEXT, { env, cf: {}, ctx: {} });
};

export const clearCloudflareEnvironment = (): void => {
	Reflect.deleteProperty(globalThis, CLOUDFLARE_CONTEXT);
};

export const fakeDatabase = (
	run: () => Promise<TLeadRunResult>,
): TLeadDatabase => {
	const statement: TLeadStatement = {
		bind: (): TLeadStatement => statement,
		run,
	};
	return { prepare: (): TLeadStatement => statement };
};
