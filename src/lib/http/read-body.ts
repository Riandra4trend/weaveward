import { ERROR_MESSAGE } from "@/messages";
import { CONTENT_TYPE, HTTP_HEADER, HTTP_STATUS } from "@/shared/http";
import { A } from "@mobily/ts-belt";
import { EAppError } from "./app-error";
import { ERROR_CODE } from "./error-code";

const tooLarge = (): EAppError =>
	new EAppError({
		code: ERROR_CODE.PAYLOAD_TOO_LARGE,
		status: HTTP_STATUS.PAYLOAD_TOO_LARGE,
		message: ERROR_MESSAGE.REQUEST_TOO_LARGE,
	});

const concat = (chunks: readonly Uint8Array[], size: number): Uint8Array => {
	const bytes = new Uint8Array(size);
	A.reduce(chunks, 0, (offset, chunk): number => {
		bytes.set(chunk, offset);
		return offset + chunk.byteLength;
	});
	return bytes;
};

export const readBoundedBytes = async (
	request: Request,
	maxBytes: number,
): Promise<Uint8Array> => {
	if (Number(request.headers.get(HTTP_HEADER.CONTENT_LENGTH) ?? 0) > maxBytes) {
		throw tooLarge();
	}
	const reader = request.body?.getReader();
	if (!reader) {
		throw new EAppError({
			code: ERROR_CODE.BAD_REQUEST,
			status: HTTP_STATUS.BAD_REQUEST,
			message: ERROR_MESSAGE.REQUEST_EMPTY,
		});
	}
	const chunks: Uint8Array[] = [];
	let size = 0;
	for (
		let chunk = await reader.read();
		!chunk.done;
		chunk = await reader.read()
	) {
		size += chunk.value.byteLength;
		if (size > maxBytes) {
			await reader.cancel();
			throw tooLarge();
		}
		chunks.push(chunk.value);
	}
	return concat(chunks, size);
};

export const isJsonRequest = (request: Request): boolean =>
	(request.headers.get(HTTP_HEADER.CONTENT_TYPE) ?? "")
		.toLowerCase()
		.startsWith(CONTENT_TYPE.JSON);

export const readJsonBody = async (
	request: Request,
	maxBytes: number,
): Promise<unknown> => {
	if (!isJsonRequest(request)) {
		throw new EAppError({
			code: ERROR_CODE.UNSUPPORTED_MEDIA_TYPE,
			status: HTTP_STATUS.UNSUPPORTED_MEDIA_TYPE,
			message: ERROR_MESSAGE.JSON_REQUIRED,
		});
	}
	const bytes = await readBoundedBytes(request, maxBytes);
	try {
		return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
	} catch (error) {
		throw new EAppError({
			code: ERROR_CODE.BAD_REQUEST,
			status: HTTP_STATUS.BAD_REQUEST,
			message: ERROR_MESSAGE.JSON_INVALID,
			cause: { name: error instanceof Error ? error.name : typeof error },
		});
	}
};
