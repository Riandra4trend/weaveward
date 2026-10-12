import { match } from "ts-pattern";
import type { TCmsMediaMime } from "../constants";
import { detectJpeg, hasJpegBounds } from "./jpeg";
import { detectPng, isPngSignature } from "./png";
import { detectWebp, isWebpContainer } from "./webp";

const MIN_IMAGE_BYTES = 20;

export const detectCmsImage = (bytes: Uint8Array): TCmsMediaMime | null => {
	if (bytes.length < MIN_IMAGE_BYTES) {
		return null;
	}
	const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
	return match(bytes)
		.when(isPngSignature, (): TCmsMediaMime | null => detectPng(bytes, view))
		.when(hasJpegBounds, (): TCmsMediaMime | null => detectJpeg(bytes, view))
		.when(
			(value): boolean => isWebpContainer(value, view),
			(): TCmsMediaMime | null => detectWebp(bytes, view),
		)
		.otherwise((): null => null);
};
