import { A } from "@mobily/ts-belt";
import { CMS_MEDIA_MIME, type TCmsMediaMime } from "../constants";
import { startsWithBytes, withinImageLimits } from "./bytes";

const JPEG_START: readonly number[] = [255, 216, 255];
const JPEG_MARKER_PREFIX = 255;
const JPEG_END_MARKER = 217;
const JPEG_START_OF_SCAN = 218;
const JPEG_FRAME_MARKERS: readonly number[] = [
	192, 193, 194, 195, 197, 198, 199, 201, 202, 203, 205, 206, 207,
];
const JPEG_FIRST_SEGMENT = 2;
const JPEG_SEGMENT_LOOKAHEAD = 4;
const JPEG_LENGTH_BYTES = 2;
const JPEG_MIN_SEGMENT = 2;
const JPEG_MIN_FRAME_SEGMENT = 8;
const JPEG_HEIGHT_OFFSET = 3;
const JPEG_WIDTH_OFFSET = 5;

export const hasJpegBounds = (bytes: Uint8Array): boolean =>
	startsWithBytes(bytes, JPEG_START) &&
	bytes[bytes.length - 2] === JPEG_MARKER_PREFIX &&
	bytes[bytes.length - 1] === JPEG_END_MARKER;

const validFrame = (view: DataView, offset: number, length: number): boolean =>
	length >= JPEG_MIN_FRAME_SEGMENT &&
	withinImageLimits(
		view.getUint16(offset + JPEG_WIDTH_OFFSET),
		view.getUint16(offset + JPEG_HEIGHT_OFFSET),
	);

const hasFrameBeforeScan = (bytes: Uint8Array, view: DataView): boolean => {
	let offset = JPEG_FIRST_SEGMENT;
	let frame = false;
	while (offset + JPEG_SEGMENT_LOOKAHEAD < bytes.length) {
		if (bytes[offset] !== JPEG_MARKER_PREFIX) {
			return false;
		}
		offset += 1;
		while (bytes[offset] === JPEG_MARKER_PREFIX) {
			offset += 1;
		}
		const marker = bytes[offset];
		offset += 1;
		if (marker === JPEG_START_OF_SCAN) {
			return frame;
		}
		if (
			marker === JPEG_END_MARKER ||
			offset + JPEG_LENGTH_BYTES > bytes.length
		) {
			return false;
		}
		const length = view.getUint16(offset);
		if (length < JPEG_MIN_SEGMENT || offset + length > bytes.length) {
			return false;
		}
		if (A.includes(JPEG_FRAME_MARKERS, marker)) {
			if (!validFrame(view, offset, length)) {
				return false;
			}
			frame = true;
		}
		offset += length;
	}
	return false;
};

export const detectJpeg = (
	bytes: Uint8Array,
	view: DataView,
): TCmsMediaMime | null =>
	hasFrameBeforeScan(bytes, view) ? CMS_MEDIA_MIME.JPEG : null;
