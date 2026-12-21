import "server-only";
import type { z } from "zod";
import {
	jsonResponse,
	readJsonBody,
	requestContext,
	type TRequestContext,
} from "@/lib/http";
import {
	CACHE_CONTROL,
	HTTP_HEADER,
	ROBOTS_DIRECTIVE,
	type THttpStatus,
} from "@/shared/http";
import { parseAuthInput } from "./schema";

export const ACCOUNT_BODY_BYTES = 8192;

export const ACCOUNT_HEADER = {
	SET_COOKIE: "Set-Cookie",
	CONTENT_DISPOSITION: "Content-Disposition",
	CONTENT_TYPE_OPTIONS: "X-Content-Type-Options",
	LOCATION: "Location",
} as const;

const VARY_COOKIE = "Cookie";

export const ACCOUNT_PRIVATE_HEADERS: Record<string, string> = {
	[HTTP_HEADER.CACHE_CONTROL]: CACHE_CONTROL.PRIVATE_NO_STORE,
	[HTTP_HEADER.ROBOTS_TAG]: ROBOTS_DIRECTIVE.NOINDEX_NOFOLLOW,
	[HTTP_HEADER.VARY]: VARY_COOKIE,
};

export const accountContext = (
	route: string,
	request: Request,
): TRequestContext => requestContext(route, request, ACCOUNT_PRIVATE_HEADERS);

export const accountJson = (
	body: unknown,
	status: THttpStatus,
	headers: Record<string, string> = {},
): Response =>
	jsonResponse(body, status, { ...ACCOUNT_PRIVATE_HEADERS, ...headers });

export const readAccountInput = async <T>(
	request: Request,
	schema: z.ZodType<T>,
): Promise<T> =>
	parseAuthInput(schema, await readJsonBody(request, ACCOUNT_BODY_BYTES));

export const ACCOUNT_REDIRECT_STATUS = 303;
