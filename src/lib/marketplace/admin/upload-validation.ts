import { A, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { detectCmsImage } from "@/lib/cms/media/detect";
import { CMS_MEDIA_MIME, type TCmsMediaMime } from "@/lib/cms/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ADMIN_FILE_CONTENT_TYPE,
	ADMIN_FILE_EXTENSION,
	ADMIN_UPLOAD_KIND,
	ADMIN_UPLOAD_LIMIT,
	type TAdminAssetKind,
} from "./constants";

export type TValidatedAsset = {
	extension: string;
	contentType: string;
	size: number;
};

export type TValidatedImage = {
	extension: string;
	contentType: TCmsMediaMime;
	size: number;
};

const MESSAGE = MARKETPLACE_MESSAGE.ADMIN_ERROR;
const EXTENSION_SEPARATOR = ".";
const ZIP_LOCAL_HEADER: readonly number[] = [0x50, 0x4b, 0x03, 0x04];
const FIG_HEADER: readonly number[] = [
	0x66, 0x69, 0x67, 0x2d, 0x6b, 0x69, 0x77, 0x69,
];

const startsWith = (bytes: Uint8Array, signature: readonly number[]): boolean =>
	A.eq(
		signature,
		[...bytes.subarray(0, A.length(signature))],
		(expected: number, actual: number): boolean => expected === actual,
	);

export const isZipArchive = (bytes: Uint8Array): boolean =>
	startsWith(bytes, ZIP_LOCAL_HEADER);

export const isFigmaFile = (bytes: Uint8Array): boolean =>
	startsWith(bytes, FIG_HEADER) || isZipArchive(bytes);

export const fileExtension = (fileName: string): string => {
	const parts = S.split(S.toLowerCase(S.trim(fileName)), EXTENSION_SEPARATOR);
	return A.length(parts) > 1 ? (A.last(parts) ?? "") : "";
};

export const sizeRejection = (size: number, maxBytes: number): string | null =>
	match(size)
		.when(
			(value: number): boolean => value <= 0,
			(): string => MESSAGE.UPLOAD_EMPTY,
		)
		.when(
			(value: number): boolean => value > maxBytes,
			(): string =>
				maxBytes === ADMIN_UPLOAD_LIMIT.ASSET_MAX_BYTES
					? MESSAGE.UPLOAD_TOO_LARGE_ASSET
					: MESSAGE.UPLOAD_TOO_LARGE_IMAGE,
		)
		.otherwise((): null => null);

type TAssetRule = {
	extension: string;
	contentType: string;
	extensionMessage: string;
	contentMessage: string;
	matches: (bytes: Uint8Array) => boolean;
};

const assetRule = (kind: TAdminAssetKind): TAssetRule =>
	match(kind)
		.with(
			ADMIN_UPLOAD_KIND.DESIGN,
			(): TAssetRule => ({
				extension: ADMIN_FILE_EXTENSION.FIG,
				contentType: ADMIN_FILE_CONTENT_TYPE.FIG,
				extensionMessage: MESSAGE.UPLOAD_DESIGN_EXTENSION,
				contentMessage: MESSAGE.UPLOAD_DESIGN_CONTENT,
				matches: isFigmaFile,
			}),
		)
		.with(
			ADMIN_UPLOAD_KIND.SOURCE,
			(): TAssetRule => ({
				extension: ADMIN_FILE_EXTENSION.ZIP,
				contentType: ADMIN_FILE_CONTENT_TYPE.ZIP,
				extensionMessage: MESSAGE.UPLOAD_SOURCE_EXTENSION,
				contentMessage: MESSAGE.UPLOAD_SOURCE_CONTENT,
				matches: isZipArchive,
			}),
		)
		.exhaustive();

export const assetNameRejection = (
	kind: TAdminAssetKind,
	fileName: string,
): string | null => {
	const rule = assetRule(kind);
	return fileExtension(fileName) === rule.extension
		? null
		: rule.extensionMessage;
};

export const assetRejection = (
	kind: TAdminAssetKind,
	fileName: string,
	bytes: Uint8Array,
): string | null =>
	assetNameRejection(kind, fileName) ??
	sizeRejection(bytes.length, ADMIN_UPLOAD_LIMIT.ASSET_MAX_BYTES) ??
	(assetRule(kind).matches(bytes) ? null : assetRule(kind).contentMessage);

export const validatedAsset = (
	kind: TAdminAssetKind,
	bytes: Uint8Array,
): TValidatedAsset => ({
	extension: assetRule(kind).extension,
	contentType: assetRule(kind).contentType,
	size: bytes.length,
});

export const imageExtension = (mime: TCmsMediaMime): string =>
	match(mime)
		.with(CMS_MEDIA_MIME.PNG, (): string => ADMIN_FILE_EXTENSION.PNG)
		.with(CMS_MEDIA_MIME.JPEG, (): string => ADMIN_FILE_EXTENSION.JPEG)
		.with(CMS_MEDIA_MIME.WEBP, (): string => ADMIN_FILE_EXTENSION.WEBP)
		.exhaustive();

export const detectImage = (
	bytes: Uint8Array,
	declaredType: string,
): TValidatedImage | null => {
	const detected = detectCmsImage(bytes);
	return detected !== null && detected === S.toLowerCase(declaredType)
		? {
				extension: imageExtension(detected),
				contentType: detected,
				size: bytes.length,
			}
		: null;
};
