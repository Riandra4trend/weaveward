import { HTTP_HEADER } from "@/shared/http";

export type TRequestContext = {
	route: string;
	requestId: string;
	headers?: Record<string, string>;
};

export const requestIdFrom = (request: Request): string =>
	request.headers.get(HTTP_HEADER.CF_RAY) ?? crypto.randomUUID();

export const requestContext = (
	route: string,
	request: Request,
	headers?: Record<string, string>,
): TRequestContext => ({
	route,
	requestId: requestIdFrom(request),
	headers,
});
