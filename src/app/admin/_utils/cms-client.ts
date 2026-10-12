import { match } from "ts-pattern";
import { CMS_MESSAGE } from "@/messages";
import { CONTENT_TYPE, HTTP_HEADER } from "@/shared/http";
import {
	ABORT_ERROR,
	FETCH_CACHE,
	NETWORK_FAILURE_STATUS,
	SERVER_ERROR_STATUS,
	type TRequestMethod,
} from "../_constants/request";
import { envelopeMessage, parseErrorEnvelope } from "./cms-error-envelope";
import { ECmsRequestError } from "./cms-request-error";

export const isAbortError = (cause: unknown): boolean =>
	match(cause)
		.with({ name: ABORT_ERROR }, (): boolean => true)
		.otherwise((): boolean => false);

const send = async (path: string, init?: RequestInit): Promise<Response> => {
	try {
		return await fetch(path, { cache: FETCH_CACHE, ...init });
	} catch (cause) {
		if (isAbortError(cause)) {
			throw cause;
		}
		throw new ECmsRequestError({
			status: NETWORK_FAILURE_STATUS,
			message: CMS_MESSAGE.SHARED.UNREACHABLE,
		});
	}
};

const readBody = async (response: Response): Promise<unknown> => {
	try {
		return await response.json();
	} catch (cause) {
		if (isAbortError(cause)) {
			throw cause;
		}
		return null;
	}
};

const serverReference = (
	response: Response,
	reference: string | undefined,
): string | undefined =>
	response.status >= SERVER_ERROR_STATUS
		? (reference ?? response.headers.get(HTTP_HEADER.REQUEST_ID) ?? undefined)
		: undefined;

const requestFailure = (
	response: Response,
	body: unknown,
): ECmsRequestError => {
	const envelope = parseErrorEnvelope(body);
	return new ECmsRequestError({
		status: response.status,
		message: envelopeMessage(envelope),
		reference: serverReference(response, envelope?.reference),
	});
};

export const fetchCms = async <T>(
	path: string,
	init?: RequestInit,
): Promise<T> => {
	const response = await send(path, init);
	const body = await readBody(response);
	if (!response.ok || body === null) {
		throw requestFailure(response, body);
	}
	return body as T;
};

export const jsonRequest = (
	method: TRequestMethod,
	body: unknown,
	signal?: AbortSignal,
): RequestInit => ({
	method,
	headers: { [HTTP_HEADER.CONTENT_TYPE]: CONTENT_TYPE.JSON },
	body: JSON.stringify(body),
	signal,
});
