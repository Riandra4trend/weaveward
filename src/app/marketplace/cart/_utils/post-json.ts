import { CONTENT_TYPE, HTTP_HEADER } from "@/shared/http";

export type TApiFailure = {
	message: string;
	fields: Record<string, string>;
};

export type TApiResult<T> =
	| { ok: true; data: T }
	| { ok: false; error: TApiFailure };

type TErrorEnvelope = {
	error?: { message?: string; fields?: Record<string, string> };
};

const HTTP_METHOD = {
	GET: "GET",
	POST: "POST",
} as const;

const toResult = async <T>(
	response: Response,
	fallback: string,
): Promise<TApiResult<T>> => {
	const body: unknown = await response.json().catch((): null => null);
	if (response.ok) {
		return { ok: true, data: body as T };
	}
	const envelope = (body ?? {}) as TErrorEnvelope;
	return {
		ok: false,
		error: {
			message: envelope.error?.message ?? fallback,
			fields: envelope.error?.fields ?? {},
		},
	};
};

const failure = <T>(fallback: string): TApiResult<T> => ({
	ok: false,
	error: { message: fallback, fields: {} },
});

export const postJson = <T>(
	url: string,
	body: unknown,
	fallback: string,
	signal?: AbortSignal,
): Promise<TApiResult<T>> =>
	fetch(url, {
		method: HTTP_METHOD.POST,
		headers: { [HTTP_HEADER.CONTENT_TYPE]: CONTENT_TYPE.JSON },
		body: JSON.stringify(body),
		signal,
	})
		.then(
			(response: Response): Promise<TApiResult<T>> =>
				toResult<T>(response, fallback),
		)
		.catch((): TApiResult<T> => failure<T>(fallback));

export const getJson = <T>(
	url: string,
	fallback: string,
): Promise<TApiResult<T>> =>
	fetch(url, { method: HTTP_METHOD.GET })
		.then(
			(response: Response): Promise<TApiResult<T>> =>
				toResult<T>(response, fallback),
		)
		.catch((): TApiResult<T> => failure<T>(fallback));
