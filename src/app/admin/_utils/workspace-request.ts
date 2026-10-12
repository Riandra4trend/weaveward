import { HTTP_STATUS } from "@/shared/http";
import { SESSION_EXPIRED_EVENT } from "../_constants/request";
import { fetchCms } from "./cms-client";
import { ECmsRequestError } from "./cms-request-error";

const isUnauthorized = (cause: unknown): boolean =>
	cause instanceof ECmsRequestError &&
	cause.status === HTTP_STATUS.UNAUTHORIZED;

export const requestCms = async <T>(
	path: string,
	init?: RequestInit,
): Promise<T> => {
	try {
		return await fetchCms<T>(path, init);
	} catch (cause) {
		if (isUnauthorized(cause)) {
			window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
		}
		throw cause;
	}
};
