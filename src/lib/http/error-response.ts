import { logger } from "@/lib/logger";
import { ERROR_MESSAGE } from "@/messages";
import { HTTP_HEADER, HTTP_STATUS } from "@/shared/http";
import { match } from "ts-pattern";
import { EAppError, isAppError, type TErrorFields } from "./app-error";
import { ERROR_CODE, type TErrorCode } from "./error-code";
import { jsonResponse } from "./json-response";
import { HTTP_LOG_EVENT } from "./log-event";
import type { TRequestContext } from "./request-context";

export type TErrorBody = {
	error: {
		code: TErrorCode;
		message: string;
		fields?: TErrorFields;
		reference: string;
	};
};

const errorBody = (error: EAppError, reference: string): TErrorBody => ({
	error: {
		code: error.code,
		message: error.message,
		...(error.fields ? { fields: error.fields } : {}),
		reference,
	},
});

export const errorResponse = (
	error: EAppError,
	context: TRequestContext,
): Response =>
	jsonResponse(errorBody(error, context.requestId), error.status, {
		...context.headers,
		...error.headers,
		[HTTP_HEADER.REQUEST_ID]: context.requestId,
	});

const unexpectedError = (cause: unknown): EAppError =>
	new EAppError({
		code: ERROR_CODE.INTERNAL,
		status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
		message: ERROR_MESSAGE.UNEXPECTED,
		cause,
	});

export const toErrorResponse = (
	error: unknown,
	context: TRequestContext,
): Response =>
	match(error)
		.when(isAppError, (expected): Response => {
			logger.info(HTTP_LOG_EVENT.REQUEST_REJECTED, {
				route: context.route,
				requestId: context.requestId,
				code: expected.code,
				status: expected.status,
				cause: expected.cause,
			});
			return errorResponse(expected, context);
		})
		.otherwise((unexpected): Response => {
			logger.error(HTTP_LOG_EVENT.REQUEST_FAILED, {
				route: context.route,
				requestId: context.requestId,
				error: unexpected,
			});
			return errorResponse(unexpectedError(unexpected), context);
		});

export const handleRoute = async (
	context: TRequestContext,
	run: () => Promise<Response>,
): Promise<Response> => {
	try {
		return await run();
	} catch (error) {
		return toErrorResponse(error, context);
	}
};
