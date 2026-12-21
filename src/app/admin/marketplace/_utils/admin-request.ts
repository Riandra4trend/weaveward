import { fetchCms, jsonRequest } from "../../_utils/cms-client";
import type { TRequestMethod } from "../../_constants/request";

export const adminRequest = <T>(
	path: string,
	method: TRequestMethod,
	body: unknown = {},
): Promise<T> => fetchCms<T>(path, jsonRequest(method, body));

export const adminGet = <T>(path: string): Promise<T> => fetchCms<T>(path);
