import "server-only";
import { match } from "ts-pattern";
import {
	type EAppError,
	handleRoute,
	isAppError,
	jsonResponse,
	requestContext,
	type TRequestContext,
} from "@/lib/http";
import { logger, type TLogFields } from "@/lib/logger";
import { CMS_MESSAGE } from "@/messages";
import {
	CACHE_CONTROL,
	HTTP_HEADER,
	HTTP_STATUS,
	type THttpStatus,
} from "@/shared/http";
import { cmsStorageError, ECmsStorageError } from "./error";
import { CMS_LOG_EVENT, cmsLogFields } from "./log-event";

export const CMS_HEADER = {
	CONTENT_TYPE_OPTIONS: "X-Content-Type-Options",
	SET_COOKIE: "Set-Cookie",
	CONTENT_DISPOSITION: "Content-Disposition",
} as const;

const ROBOTS_NOINDEX = "noindex, nofollow";
const NOSNIFF = "nosniff";
const VARY_COOKIE = "Cookie";

export const CMS_PRIVATE_HEADERS: Record<string, string> = {
	[HTTP_HEADER.CACHE_CONTROL]: CACHE_CONTROL.PRIVATE_NO_STORE,
	[HTTP_HEADER.ROBOTS_TAG]: ROBOTS_NOINDEX,
	[CMS_HEADER.CONTENT_TYPE_OPTIONS]: NOSNIFF,
	[HTTP_HEADER.VARY]: VARY_COOKIE,
};

export const CMS_PUBLIC_MEDIA_HEADERS: Record<string, string> = {
	[HTTP_HEADER.CACHE_CONTROL]: CACHE_CONTROL.NO_STORE,
	[CMS_HEADER.CONTENT_TYPE_OPTIONS]: NOSNIFF,
	[HTTP_HEADER.VARY]: VARY_COOKIE,
};

export const cmsContext = (route: string, request: Request): TRequestContext =>
	requestContext(route, request, CMS_PRIVATE_HEADERS);

export const cmsJson = (
	body: unknown,
	status: THttpStatus,
	context: TRequestContext,
	headers: Record<string, string> = {},
): Response =>
	jsonResponse(body, status, {
		...CMS_PRIVATE_HEADERS,
		[HTTP_HEADER.REQUEST_ID]: context.requestId,
		...headers,
	});

const asCmsFailure = (error: unknown): EAppError =>
	isAppError(error)
		? error
		: cmsStorageError(CMS_MESSAGE.ERROR.UNAVAILABLE, error);

const isStorageFailure = (failure: EAppError): boolean =>
	failure instanceof ECmsStorageError;

const isUnavailable = (failure: EAppError): boolean =>
	failure.status === HTTP_STATUS.SERVICE_UNAVAILABLE;

const failureFields = (
	failure: EAppError,
	context: TRequestContext,
): TLogFields => ({
	...cmsLogFields(context),
	reason: failure.message,
	error: failure.cause,
});

const reportFailure = (failure: EAppError, context: TRequestContext): void =>
	match(failure)
		.when(isStorageFailure, (storage): void =>
			logger.error(
				CMS_LOG_EVENT.STORAGE_UNAVAILABLE,
				failureFields(storage, context),
			),
		)
		.when(isUnavailable, (unavailable): void =>
			logger.warn(
				CMS_LOG_EVENT.MISCONFIGURED,
				failureFields(unavailable, context),
			),
		)
		.otherwise((): void => undefined);

export const cmsRoute = (
	context: TRequestContext,
	run: () => Promise<Response>,
): Promise<Response> =>
	handleRoute(context, async (): Promise<Response> => {
		try {
			return await run();
		} catch (error) {
			const failure = asCmsFailure(error);
			reportFailure(failure, context);
			throw failure;
		}
	});
