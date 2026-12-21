import { MARKETPLACE_MESSAGE } from "@/messages";
import { CONTENT_TYPE, HTTP_HEADER } from "@/shared/http";

export const ACCOUNT_REQUEST_METHOD = {
	GET: "GET",
	POST: "POST",
	PATCH: "PATCH",
	PUT: "PUT",
} as const;

export type TAccountRequestMethod =
	(typeof ACCOUNT_REQUEST_METHOD)[keyof typeof ACCOUNT_REQUEST_METHOD];

export type TFieldErrors = Readonly<Record<string, string>>;

type TErrorEnvelope = {
	error?: { message?: string; fields?: Record<string, string> };
};

const SAME_ORIGIN: RequestCredentials = "same-origin";
const NETWORK_FAILURE_STATUS = 0;
const NO_FIELDS: TFieldErrors = {};

export class EAccountRequestError extends Error {
	readonly fields: TFieldErrors;
	readonly status: number;

	constructor(message: string, fields: TFieldErrors, status: number) {
		super(message);
		this.fields = fields;
		this.status = status;
	}
}

const networkFailure = (): EAccountRequestError =>
	new EAccountRequestError(
		MARKETPLACE_MESSAGE.AUTH.REQUEST_FAILED,
		NO_FIELDS,
		NETWORK_FAILURE_STATUS,
	);

export const toAccountRequestError = (cause: unknown): EAccountRequestError =>
	cause instanceof EAccountRequestError ? cause : networkFailure();

const requestInit = (
	method: TAccountRequestMethod,
	body: unknown,
): RequestInit =>
	body === undefined
		? { method, credentials: SAME_ORIGIN }
		: {
				method,
				credentials: SAME_ORIGIN,
				headers: { [HTTP_HEADER.CONTENT_TYPE]: CONTENT_TYPE.JSON },
				body: JSON.stringify(body),
			};

export const requestAccountJson = async <TResult>(
	url: string,
	method: TAccountRequestMethod,
	body?: unknown,
): Promise<TResult> => {
	const response = await fetch(url, requestInit(method, body)).catch(
		(): null => null,
	);
	if (response === null) {
		throw networkFailure();
	}
	const payload: unknown = await response.json().catch((): null => null);
	if (response.ok) {
		return payload as TResult;
	}
	const envelope = (payload ?? {}) as TErrorEnvelope;
	throw new EAccountRequestError(
		envelope.error?.message ?? MARKETPLACE_MESSAGE.AUTH.REQUEST_FAILED,
		envelope.error?.fields ?? NO_FIELDS,
		response.status,
	);
};
