import { A, D, G, S } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";

export const HTTP_METHOD = {
	GET: "GET",
	POST: "POST",
	PUT: "PUT",
	PATCH: "PATCH",
} as const;

export type THttpMethod = (typeof HTTP_METHOD)[keyof typeof HTTP_METHOD];

export const API_OUTCOME = {
	OK: "ok",
	FAILED: "failed",
} as const;

export type TCloudflareMessage = {
	code: number;
	message: string;
};

export type TApiOk<T> = {
	outcome: typeof API_OUTCOME.OK;
	value: T;
};

export type TApiFailed = {
	outcome: typeof API_OUTCOME.FAILED;
	status: number;
	errors: readonly TCloudflareMessage[];
};

export type TApiResult<T> = TApiOk<T> | TApiFailed;

export type TApiQuery = Readonly<Record<string, string>>;

export type TApiRequest = {
	method: THttpMethod;
	path: string;
	query?: TApiQuery;
	body?: unknown;
};

export type TCloudflareClient = {
	send: <T>(request: TApiRequest) => Promise<TApiResult<T>>;
};

type TEnvelope = {
	success?: boolean;
	errors?: readonly TCloudflareMessage[];
	result?: unknown;
};

const API_BASE_URL = "https://api.cloudflare.com/client/v4";
const AUTHORIZATION_HEADER = "Authorization";
const CONTENT_TYPE_HEADER = "Content-Type";
const JSON_CONTENT_TYPE = "application/json";
const BEARER_PREFIX = "Bearer ";
const REQUEST_TIMEOUT_MS = 30_000;
const NO_RESPONSE_STATUS = 0;
const LOCAL_ERROR_CODE = 0;
const NOT_FOUND_STATUS = 404;
const ERROR_SEPARATOR = "; ";

const FAILURE_TEXT = {
	NO_DETAILS: "no error details in the response",
	NOT_JSON: "the response was not JSON",
	describe: (error: TCloudflareMessage): string =>
		`[${error.code}] ${error.message}`,
	status: (status: number, details: string): string =>
		status === NO_RESPONSE_STATUS ? details : `HTTP ${status}: ${details}`,
} as const;

const failed = (
	status: number,
	errors: readonly TCloudflareMessage[],
): TApiFailed => ({
	outcome: API_OUTCOME.FAILED,
	status,
	errors,
});

const localFailure = (status: number, message: string): TApiFailed =>
	failed(status, [{ code: LOCAL_ERROR_CODE, message }]);

const urlFor = (request: TApiRequest): string => {
	const url = new URL(`${API_BASE_URL}${request.path}`);
	A.forEach(
		D.toPairs(request.query ?? {}),
		([key, value]: readonly [string, string]): void => {
			url.searchParams.set(key, value);
		},
	);
	return url.toString();
};

const readEnvelope = async (response: Response): Promise<TEnvelope | null> => {
	try {
		return (await response.json()) as TEnvelope;
	} catch {
		return null;
	}
};

const toResult = <T,>(
	response: Response,
	envelope: TEnvelope | null,
): TApiResult<T> =>
	match(envelope)
		.with(
			{ success: true },
			(body: TEnvelope): TApiResult<T> => ({
				outcome: API_OUTCOME.OK,
				value: body.result as T,
			}),
		)
		.with(
			P.nullish,
			(): TApiResult<T> =>
				localFailure(
					response.status,
					S.isEmpty(response.statusText)
						? FAILURE_TEXT.NOT_JSON
						: response.statusText,
				),
		)
		.otherwise(
			(body: TEnvelope): TApiResult<T> =>
				failed(response.status, body.errors ?? []),
		);

export const createCloudflareClient = (token: string): TCloudflareClient => ({
	send: async <T,>(request: TApiRequest): Promise<TApiResult<T>> => {
		try {
			const response = await fetch(urlFor(request), {
				method: request.method,
				headers: {
					[AUTHORIZATION_HEADER]: `${BEARER_PREFIX}${token}`,
					[CONTENT_TYPE_HEADER]: JSON_CONTENT_TYPE,
				},
				body: G.isNullable(request.body)
					? undefined
					: JSON.stringify(request.body),
				signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
			});
			return toResult<T>(response, await readEnvelope(response));
		} catch (error) {
			return localFailure(
				NO_RESPONSE_STATUS,
				G.isError(error) ? error.message : String(error),
			);
		}
	},
});

export const isNotFound = (failure: TApiFailed): boolean =>
	failure.status === NOT_FOUND_STATUS;

export const describeFailure = (failure: TApiFailed): string =>
	FAILURE_TEXT.status(
		failure.status,
		A.isEmpty(failure.errors)
			? FAILURE_TEXT.NO_DETAILS
			: A.join(A.map(failure.errors, FAILURE_TEXT.describe), ERROR_SEPARATOR),
	);
