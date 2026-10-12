import { A } from "@mobily/ts-belt";
import { CMS_MEDIA_MIME, type TCmsMediaMime } from "../constants";
import { asciiAt, withinImageLimits } from "./bytes";

const RIFF = "RIFF";
const WEBP = "WEBP";
const WEBP_EXTENDED = "VP8X";
const WEBP_CHUNKS: readonly string[] = ["VP8 ", "VP8L", WEBP_EXTENDED];
const RIFF_HEADER_BYTES = 8;
const CHUNK_HEADER_END = 20;
const EXTENDED_MIN_LENGTH = 10;
const EXTENDED_MIN_BYTES = 30;
const EXTENDED_WIDTH_OFFSET = 24;
const EXTENDED_HEIGHT_OFFSET = 27;

export const isWebpContainer = (bytes: Uint8Array, view: DataView): boolean =>
	asciiAt(bytes, 0, 4) === RIFF &&
	asciiAt(bytes, 8, 12) === WEBP &&
	view.getUint32(4, true) === bytes.length - RIFF_HEADER_BYTES;

const extendedSide = (bytes: Uint8Array, offset: number): number =>
	1 + bytes[offset] + (bytes[offset + 1] << 8) + (bytes[offset + 2] << 16);

const validExtended = (bytes: Uint8Array, length: number): boolean =>
	length >= EXTENDED_MIN_LENGTH &&
	bytes.length >= EXTENDED_MIN_BYTES &&
	withinImageLimits(
		extendedSide(bytes, EXTENDED_WIDTH_OFFSET),
		extendedSide(bytes, EXTENDED_HEIGHT_OFFSET),
	);

export const detectWebp = (
	bytes: Uint8Array,
	view: DataView,
): TCmsMediaMime | null => {
	const kind = asciiAt(bytes, 12, 16);
	const length = view.getUint32(16, true);
	if (
		!length ||
		length + CHUNK_HEADER_END > bytes.length ||
		!A.includes(WEBP_CHUNKS, kind)
	) {
		return null;
	}
	if (kind === WEBP_EXTENDED && !validExtended(bytes, length)) {
		return null;
	}
	return CMS_MEDIA_MIME.WEBP;
};
