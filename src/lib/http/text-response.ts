import { HTTP_HEADER, HTTP_STATUS, type THttpStatus } from "@/shared/http";

export const textResponse = (
	body: string,
	contentType: string,
	headers: Record<string, string> = {},
	status: THttpStatus = HTTP_STATUS.OK,
): Response =>
	new Response(body, {
		status,
		headers: { [HTTP_HEADER.CONTENT_TYPE]: contentType, ...headers },
	});
