import { CMS_MEDIA_MIME, type TCmsMediaMime } from "../constants";
import { asciiAt, startsWithBytes, withinImageLimits } from "./bytes";

const PNG_SIGNATURE: readonly number[] = [137, 80, 78, 71, 13, 10, 26, 10];
const PNG_MIN_BYTES = 45;
const PNG_HEADER_LENGTH = 13;
const PNG_CHUNK_OVERHEAD = 12;
const PNG_FIRST_CHUNK = 8;
const PNG_TYPE_OFFSET = 4;
const PNG_TYPE_LENGTH = 4;
const PNG_WIDTH_OFFSET = 16;
const PNG_HEIGHT_OFFSET = 20;

const PNG_CHUNK = {
	HEADER: "IHDR",
	DATA: "IDAT",
	END: "IEND",
} as const;

export const isPngSignature = (bytes: Uint8Array): boolean =>
	startsWithBytes(bytes, PNG_SIGNATURE);

const chunkType = (bytes: Uint8Array, offset: number): string =>
	asciiAt(
		bytes,
		offset + PNG_TYPE_OFFSET,
		offset + PNG_TYPE_OFFSET + PNG_TYPE_LENGTH,
	);

const hasValidHeader = (bytes: Uint8Array, view: DataView): boolean =>
	bytes.length >= PNG_MIN_BYTES &&
	view.getUint32(PNG_FIRST_CHUNK) === PNG_HEADER_LENGTH &&
	chunkType(bytes, PNG_FIRST_CHUNK) === PNG_CHUNK.HEADER &&
	withinImageLimits(
		view.getUint32(PNG_WIDTH_OFFSET),
		view.getUint32(PNG_HEIGHT_OFFSET),
	);

const hasCompleteChunks = (bytes: Uint8Array, view: DataView): boolean => {
	let offset = PNG_FIRST_CHUNK;
	let imageData = false;
	while (offset + PNG_CHUNK_OVERHEAD <= bytes.length) {
		const length = view.getUint32(offset);
		const kind = chunkType(bytes, offset);
		const next = offset + length + PNG_CHUNK_OVERHEAD;
		if (next > bytes.length) {
			return false;
		}
		imageData = imageData || kind === PNG_CHUNK.DATA;
		if (kind === PNG_CHUNK.END) {
			return length === 0 && next === bytes.length && imageData;
		}
		offset = next;
	}
	return false;
};

export const detectPng = (
	bytes: Uint8Array,
	view: DataView,
): TCmsMediaMime | null =>
	hasValidHeader(bytes, view) && hasCompleteChunks(bytes, view)
		? CMS_MEDIA_MIME.PNG
		: null;
