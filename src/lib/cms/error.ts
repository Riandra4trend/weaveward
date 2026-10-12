import {
	EAppError,
	ERROR_CODE,
	type TErrorCode,
	type TErrorFields,
} from "@/lib/http";
import { CMS_MESSAGE } from "@/messages";
import { HTTP_HEADER, HTTP_STATUS, type THttpStatus } from "@/shared/http";
import { CMS_LOGIN_LIMIT } from "./constants";

export class ECmsError extends EAppError {}

export class ECmsStorageError extends ECmsError {}

const cmsError = (
	code: TErrorCode,
	status: THttpStatus,
	message: string,
	fields?: TErrorFields,
): ECmsError => new ECmsError({ code, status, message, fields });

export const cmsBadRequest = (message: string, cause?: unknown): ECmsError =>
	new ECmsError({
		code: ERROR_CODE.BAD_REQUEST,
		status: HTTP_STATUS.BAD_REQUEST,
		message,
		cause,
	});

export const cmsInvalid = (message: string, fields?: TErrorFields): ECmsError =>
	cmsError(
		ERROR_CODE.VALIDATION_FAILED,
		HTTP_STATUS.BAD_REQUEST,
		message,
		fields,
	);

export const cmsUnauthorized = (message: string): ECmsError =>
	cmsError(ERROR_CODE.UNAUTHORIZED, HTTP_STATUS.UNAUTHORIZED, message);

export const cmsForbiddenOrigin = (): ECmsError =>
	cmsError(
		ERROR_CODE.FORBIDDEN_ORIGIN,
		HTTP_STATUS.FORBIDDEN,
		CMS_MESSAGE.ERROR.FOREIGN_ORIGIN,
	);

export const cmsNotFound = (message: string): ECmsError =>
	cmsError(ERROR_CODE.NOT_FOUND, HTTP_STATUS.NOT_FOUND, message);

export const cmsConflict = (message: string): ECmsError =>
	cmsError(ERROR_CODE.CONFLICT, HTTP_STATUS.CONFLICT, message);

export const cmsTooLarge = (message: string): ECmsError =>
	cmsError(
		ERROR_CODE.PAYLOAD_TOO_LARGE,
		HTTP_STATUS.PAYLOAD_TOO_LARGE,
		message,
	);

export const cmsUnsupported = (message: string): ECmsError =>
	cmsError(
		ERROR_CODE.UNSUPPORTED_MEDIA_TYPE,
		HTTP_STATUS.UNSUPPORTED_MEDIA_TYPE,
		message,
	);

export const cmsRateLimited = (): ECmsError =>
	new ECmsError({
		code: ERROR_CODE.RATE_LIMITED,
		status: HTTP_STATUS.TOO_MANY_REQUESTS,
		message: CMS_MESSAGE.ERROR.RATE_LIMITED,
		headers: {
			[HTTP_HEADER.RETRY_AFTER]: String(CMS_LOGIN_LIMIT.WINDOW_SECONDS),
		},
	});

export const cmsUnavailable = (message: string, cause?: unknown): ECmsError =>
	new ECmsError({
		code: ERROR_CODE.SERVICE_UNAVAILABLE,
		status: HTTP_STATUS.SERVICE_UNAVAILABLE,
		message,
		cause,
	});

export const cmsStorageError = (
	message: string,
	cause?: unknown,
): ECmsStorageError =>
	new ECmsStorageError({
		code: ERROR_CODE.SERVICE_UNAVAILABLE,
		status: HTTP_STATUS.SERVICE_UNAVAILABLE,
		message,
		cause,
	});
