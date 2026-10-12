import "server-only";
import { S } from "@mobily/ts-belt";
import { isAppError, readBoundedBytes, type TRequestContext } from "@/lib/http";
import { logger } from "@/lib/logger";
import { CMS_MESSAGE } from "@/messages";
import { HTTP_HEADER } from "@/shared/http";
import { cmsMediaUrl } from "../api-route";
import { CMS_MEDIA_FIELD, isCmsMediaMime } from "../constants";
import { cmsEnvironment } from "../environment";
import {
	cmsBadRequest,
	cmsInvalid,
	cmsTooLarge,
	cmsUnsupported,
} from "../error";
import { CMS_LOG_EVENT, cmsLogFields } from "../log-event";
import { cmsStore } from "../store";
import type { TCmsMedia, TCmsUpload } from "../types";
import { detectCmsImage } from "./detect";
import { mediaLimit, type TMediaLimit } from "./limit";

type TUploadCandidate = {
	mime: string;
	bytes: number;
};

type TUploadedFile = {
	file: File;
	limit: TMediaLimit;
};

const MULTIPART_PREFIX = "multipart/form-data;";
const MULTIPART_OVERHEAD_BYTES = 65_536;
const UPLOAD_METHOD = "POST";

const contentTypeOf = (request: Request): string =>
	request.headers.get(HTTP_HEADER.CONTENT_TYPE) ?? "";

const requestCandidate = (request: Request): TUploadCandidate => ({
	mime: contentTypeOf(request),
	bytes: Number(request.headers.get(HTTP_HEADER.CONTENT_LENGTH) ?? 0),
});

const fileCandidate = (file: File): TUploadCandidate => ({
	mime: file.type,
	bytes: file.size,
});

const logRejection = (
	error: unknown,
	candidate: TUploadCandidate,
	context: TRequestContext,
): void => {
	if (!isAppError(error)) {
		return;
	}
	logger.info(CMS_LOG_EVENT.MEDIA_REJECTED, {
		...cmsLogFields(context),
		code: error.code,
		mime: candidate.mime,
		bytes: candidate.bytes,
	});
};

const readUploadForm = async (
	request: Request,
	limit: TMediaLimit,
): Promise<FormData> => {
	const body = await readBoundedBytes(
		request,
		limit.maxBytes + MULTIPART_OVERHEAD_BYTES,
	);
	try {
		return await new Request(request.url, {
			method: UPLOAD_METHOD,
			headers: { [HTTP_HEADER.CONTENT_TYPE]: contentTypeOf(request) },
			body: body.slice(),
		}).formData();
	} catch (cause) {
		throw cmsBadRequest(CMS_MESSAGE.ERROR.UPLOAD_UNREADABLE, cause);
	}
};

const readUploadFile = async (request: Request): Promise<TUploadedFile> => {
	if (!S.startsWith(contentTypeOf(request), MULTIPART_PREFIX)) {
		throw cmsUnsupported(CMS_MESSAGE.ERROR.UPLOAD_FORMAT);
	}
	const limit = mediaLimit(cmsEnvironment().env);
	const form = await readUploadForm(request, limit);
	const file = form.get(CMS_MEDIA_FIELD);
	if (!(file instanceof File) || form.getAll(CMS_MEDIA_FIELD).length !== 1) {
		throw cmsBadRequest(CMS_MESSAGE.ERROR.UPLOAD_ONE_FILE);
	}
	return { file, limit };
};

const verifiedMedia = async (upload: TUploadedFile): Promise<TCmsMedia> => {
	if (upload.file.size > upload.limit.maxBytes) {
		throw cmsTooLarge(upload.limit.message);
	}
	const image = new Uint8Array(await upload.file.arrayBuffer());
	const mimeType = detectCmsImage(image);
	if (
		!mimeType ||
		!isCmsMediaMime(upload.file.type) ||
		upload.file.type !== mimeType
	) {
		throw cmsInvalid(CMS_MESSAGE.ERROR.UPLOAD_INVALID_IMAGE);
	}
	return {
		id: crypto.randomUUID(),
		bytes: image,
		mimeType,
		createdAt: new Date().toISOString(),
	};
};

const receiveUpload = async (
	request: Request,
	context: TRequestContext,
): Promise<TUploadedFile> => {
	try {
		return await readUploadFile(request);
	} catch (error) {
		logRejection(error, requestCandidate(request), context);
		throw error;
	}
};

const verifyUpload = async (
	upload: TUploadedFile,
	context: TRequestContext,
): Promise<TCmsMedia> => {
	try {
		return await verifiedMedia(upload);
	} catch (error) {
		logRejection(error, fileCandidate(upload.file), context);
		throw error;
	}
};

export const uploadCmsMedia = async (
	request: Request,
	context: TRequestContext,
): Promise<TCmsUpload> => {
	const upload = await receiveUpload(request, context);
	const media = await verifyUpload(upload, context);
	await cmsStore().saveMedia(media);
	logger.info(CMS_LOG_EVENT.MEDIA_UPLOADED, {
		...cmsLogFields(context),
		id: media.id,
		mime: media.mimeType,
		bytes: media.bytes.byteLength,
	});
	return {
		id: media.id,
		url: cmsMediaUrl(media.id),
		mimeType: media.mimeType,
		maxBytes: upload.limit.maxBytes,
	};
};
