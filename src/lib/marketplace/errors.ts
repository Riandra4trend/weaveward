import {
	EAppError,
	ERROR_CODE,
	type TErrorCode,
	type TErrorFields,
} from "@/lib/http";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { HTTP_HEADER, HTTP_STATUS, type THttpStatus } from "@/shared/http";

export class EMarketplaceError extends EAppError {}

export class EMarketplaceStorageError extends EMarketplaceError {}

export class EMarketplacePaymentError extends EMarketplaceError {}

const marketplaceError = (
	code: TErrorCode,
	status: THttpStatus,
	message: string,
	fields?: TErrorFields,
): EMarketplaceError =>
	new EMarketplaceError({ code, status, message, fields });

export const marketplaceInvalid = (
	message: string,
	fields?: TErrorFields,
): EMarketplaceError =>
	marketplaceError(
		ERROR_CODE.VALIDATION_FAILED,
		HTTP_STATUS.BAD_REQUEST,
		message,
		fields,
	);

export const marketplaceUnauthorized = (): EMarketplaceError =>
	marketplaceError(
		ERROR_CODE.UNAUTHORIZED,
		HTTP_STATUS.UNAUTHORIZED,
		MARKETPLACE_MESSAGE.ERROR.UNAUTHORIZED,
	);

export const marketplaceForbidden = (): EMarketplaceError =>
	marketplaceError(
		ERROR_CODE.FORBIDDEN_ORIGIN,
		HTTP_STATUS.FORBIDDEN,
		MARKETPLACE_MESSAGE.ERROR.FORBIDDEN,
	);

export const marketplaceNotFound = (message: string): EMarketplaceError =>
	marketplaceError(ERROR_CODE.NOT_FOUND, HTTP_STATUS.NOT_FOUND, message);

export const marketplaceConflict = (message: string): EMarketplaceError =>
	marketplaceError(ERROR_CODE.CONFLICT, HTTP_STATUS.CONFLICT, message);

export const marketplaceRateLimited = (
	retryAfterSeconds: number,
): EMarketplaceError =>
	new EMarketplaceError({
		code: ERROR_CODE.RATE_LIMITED,
		status: HTTP_STATUS.TOO_MANY_REQUESTS,
		message: MARKETPLACE_MESSAGE.ERROR.RATE_LIMITED,
		headers: { [HTTP_HEADER.RETRY_AFTER]: String(retryAfterSeconds) },
	});

export const marketplaceUnavailable = (
	message: string,
	cause?: unknown,
): EMarketplaceError =>
	new EMarketplaceError({
		code: ERROR_CODE.SERVICE_UNAVAILABLE,
		status: HTTP_STATUS.SERVICE_UNAVAILABLE,
		message,
		cause,
	});

export const marketplaceStorageError = (
	cause?: unknown,
): EMarketplaceStorageError =>
	new EMarketplaceStorageError({
		code: ERROR_CODE.SERVICE_UNAVAILABLE,
		status: HTTP_STATUS.SERVICE_UNAVAILABLE,
		message: MARKETPLACE_MESSAGE.ERROR.STORAGE_FAILED,
		cause,
	});

export const marketplaceStorageFull = (
	capGigabytes: number,
): EMarketplaceStorageError =>
	new EMarketplaceStorageError({
		code: ERROR_CODE.STORAGE_FULL,
		status: HTTP_STATUS.INSUFFICIENT_STORAGE,
		message: MARKETPLACE_MESSAGE.ERROR.STORAGE_FULL(capGigabytes),
	});

export const marketplacePaymentError = (
	message: string,
	cause?: unknown,
): EMarketplacePaymentError =>
	new EMarketplacePaymentError({
		code: ERROR_CODE.SERVICE_UNAVAILABLE,
		status: HTTP_STATUS.SERVICE_UNAVAILABLE,
		message,
		cause,
	});
