import "server-only";
import { EAppError, ERROR_CODE } from "@/lib/http";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { HTTP_HEADER, HTTP_STATUS } from "@/shared/http";
import { marketplaceInvalid } from "../errors";
import { sizeRejection } from "./upload-validation";

const MESSAGE = MARKETPLACE_MESSAGE.ADMIN_ERROR;

const uploadTooLarge = (message: string): EAppError =>
	new EAppError({
		code: ERROR_CODE.PAYLOAD_TOO_LARGE,
		status: HTTP_STATUS.PAYLOAD_TOO_LARGE,
		message,
	});

export const declaredUploadSize = (request: Request): number => {
	const size = Number(request.headers.get(HTTP_HEADER.CONTENT_LENGTH) ?? "");
	if (!Number.isSafeInteger(size)) {
		throw marketplaceInvalid(MESSAGE.UPLOAD_LENGTH_REQUIRED);
	}
	return size;
};

export const assertUploadSize = (size: number, maxBytes: number): void => {
	const rejection = sizeRejection(size, maxBytes);
	if (rejection === null) {
		return;
	}
	throw size > maxBytes
		? uploadTooLarge(rejection)
		: marketplaceInvalid(rejection);
};

export const readUploadBody = async (
	request: Request,
	maxBytes: number,
): Promise<Uint8Array> => {
	const size = declaredUploadSize(request);
	assertUploadSize(size, maxBytes);
	const reader = request.body?.getReader();
	if (!reader) {
		throw marketplaceInvalid(MESSAGE.UPLOAD_EMPTY);
	}
	const bytes = new Uint8Array(size);
	let offset = 0;
	for (
		let chunk = await reader.read();
		!chunk.done;
		chunk = await reader.read()
	) {
		if (offset + chunk.value.byteLength > size) {
			await reader.cancel();
			throw marketplaceInvalid(MESSAGE.UPLOAD_INCOMPLETE);
		}
		bytes.set(chunk.value, offset);
		offset += chunk.value.byteLength;
	}
	if (offset !== size) {
		throw marketplaceInvalid(MESSAGE.UPLOAD_INCOMPLETE);
	}
	return bytes;
};
