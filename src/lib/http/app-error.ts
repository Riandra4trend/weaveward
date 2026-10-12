import type { THttpStatus } from "@/shared/http";
import type { TErrorCode } from "./error-code";

export type TErrorFields = Record<string, string>;

export type TAppErrorOptions = {
	code: TErrorCode;
	status: THttpStatus;
	message: string;
	fields?: TErrorFields;
	headers?: Record<string, string>;
	cause?: unknown;
};

export class EAppError extends Error {
	readonly code: TErrorCode;
	readonly status: THttpStatus;
	readonly fields?: TErrorFields;
	readonly headers?: Record<string, string>;

	constructor(options: TAppErrorOptions) {
		super(options.message, { cause: options.cause });
		this.name = new.target.name;
		this.code = options.code;
		this.status = options.status;
		this.fields = options.fields;
		this.headers = options.headers;
	}
}

export const isAppError = (error: unknown): error is EAppError =>
	error instanceof EAppError;
