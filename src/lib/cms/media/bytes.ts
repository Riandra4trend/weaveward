import { A } from "@mobily/ts-belt";

const MAX_IMAGE_SIDE = 12_000;

const MAX_IMAGE_PIXELS = 60_000_000;

export const asciiAt = (
	bytes: Uint8Array,
	start: number,
	end: number,
): string => String.fromCharCode(...bytes.subarray(start, end));

export const startsWithBytes = (
	bytes: Uint8Array,
	prefix: readonly number[],
): boolean =>
	A.reduceWithIndex(
		prefix,
		true,
		(matches, byte, index): boolean => matches && bytes[index] === byte,
	);

export const withinImageLimits = (width: number, height: number): boolean =>
	width > 0 &&
	height > 0 &&
	width <= MAX_IMAGE_SIDE &&
	height <= MAX_IMAGE_SIDE &&
	width * height <= MAX_IMAGE_PIXELS;
