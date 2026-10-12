export const REQUEST_METHOD = {
	POST: "POST",
	PUT: "PUT",
	DELETE: "DELETE",
} as const;

export type TRequestMethod =
	(typeof REQUEST_METHOD)[keyof typeof REQUEST_METHOD];

export const FETCH_CACHE: RequestCache = "no-store";

export const SESSION_EXPIRED_EVENT = "cms-session-expired";

export const BEFORE_UNLOAD_EVENT = "beforeunload";

export const ABORT_ERROR = "AbortError";

export const SERVER_ERROR_STATUS = 500;

export const NETWORK_FAILURE_STATUS = 0;
