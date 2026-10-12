import { CACHE_CONTROL, HTTP_HEADER, type THttpStatus } from "@/shared/http";

export const jsonResponse = (
	body: unknown,
	status: THttpStatus,
	headers: Record<string, string> = {},
): Response =>
	Response.json(body, {
		status,
		headers: {
			[HTTP_HEADER.CACHE_CONTROL]: CACHE_CONTROL.NO_STORE,
			...headers,
		},
	});
