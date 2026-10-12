import { S } from "@mobily/ts-belt";

export const CURRENT_COLOR = "currentColor";

const HEX_PREFIX = "#";
const HEX_RADIX = 16;
const CHANNEL_LENGTH = 2;
const CHANNEL_MAX = 255;
const RED_OFFSET = 0;
const GREEN_OFFSET = 2;
const BLUE_OFFSET = 4;
const RED_WEIGHT = 0.2126;
const GREEN_WEIGHT = 0.7152;
const BLUE_WEIGHT = 0.0722;
const SRGB_LINEAR_LIMIT = 0.04045;
const SRGB_LINEAR_DIVISOR = 12.92;
const SRGB_OFFSET = 0.055;
const SRGB_SCALE = 1.055;
const SRGB_GAMMA = 2.4;
const NEAR_BLACK_LUMINANCE = 0.05;
const NEAR_WHITE_LUMINANCE = 0.75;

const linearChannel = (hex: string, offset: number): number => {
	const value =
		Number.parseInt(S.slice(hex, offset, offset + CHANNEL_LENGTH), HEX_RADIX) /
		CHANNEL_MAX;
	return value <= SRGB_LINEAR_LIMIT
		? value / SRGB_LINEAR_DIVISOR
		: ((value + SRGB_OFFSET) / SRGB_SCALE) ** SRGB_GAMMA;
};

export const relativeLuminance = (hex: string): number =>
	RED_WEIGHT * linearChannel(hex, RED_OFFSET) +
	GREEN_WEIGHT * linearChannel(hex, GREEN_OFFSET) +
	BLUE_WEIGHT * linearChannel(hex, BLUE_OFFSET);

const isNearBlackOrWhite = (luminance: number): boolean =>
	luminance < NEAR_BLACK_LUMINANCE || luminance > NEAR_WHITE_LUMINANCE;

export const logoFill = (hex: string): string =>
	isNearBlackOrWhite(relativeLuminance(hex))
		? CURRENT_COLOR
		: `${HEX_PREFIX}${hex}`;
