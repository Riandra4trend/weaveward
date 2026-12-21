import { A, pipe, S } from "@mobily/ts-belt";

export const SWATCH_TEXT = {
	LIGHT: "light",
	DARK: "dark",
} as const;

export type TSwatchText = (typeof SWATCH_TEXT)[keyof typeof SWATCH_TEXT];

export type TSwatchContrast = {
	text: TSwatchText;
	ratio: number;
};

const HEX_PREFIX = "#";
const HEX_RADIX = 16;
const SHORT_LENGTHS = [3, 4];
const CHANNEL_COUNT = 3;
const CHANNEL_MAX = 255;
const LIGHT_LUMINANCE = 1;
const DARK_TEXT_LUMINANCE = 0.006_1;
const FLARE = 0.05;
const LINEAR_THRESHOLD = 0.040_45;
const LINEAR_DIVISOR = 12.92;
const GAMMA_OFFSET = 0.055;
const GAMMA_DIVISOR = 1.055;
const GAMMA = 2.4;
const LUMINANCE_WEIGHTS = [0.212_6, 0.715_2, 0.072_2];
const RATIO_PRECISION = 10;

const expandHex = (digits: string): string =>
	A.includes(SHORT_LENGTHS, S.length(digits))
		? A.join(
				A.map(
					S.split(digits, ""),
					(digit: string): string => `${digit}${digit}`,
				),
				"",
			)
		: digits;

const channels = (hex: string): readonly number[] => {
	const digits = expandHex(S.replace(hex, HEX_PREFIX, ""));
	return A.makeWithIndex(CHANNEL_COUNT, (index: number): number =>
		Number.parseInt(S.slice(digits, index * 2, index * 2 + 2), HEX_RADIX),
	);
};

const linear = (channel: number): number => {
	const value = channel / CHANNEL_MAX;
	return value <= LINEAR_THRESHOLD
		? value / LINEAR_DIVISOR
		: ((value + GAMMA_OFFSET) / GAMMA_DIVISOR) ** GAMMA;
};

export const relativeLuminance = (hex: string): number =>
	pipe(
		A.zip(channels(hex), LUMINANCE_WEIGHTS),
		A.reduce(
			0,
			(sum: number, pair: readonly [number, number]): number =>
				sum + linear(pair[0]) * pair[1],
		),
	);

export const contrastRatio = (first: number, second: number): number =>
	(Math.max(first, second) + FLARE) / (Math.min(first, second) + FLARE);

export const swatchContrast = (hex: string): TSwatchContrast => {
	const luminance = relativeLuminance(hex);
	const light = contrastRatio(luminance, LIGHT_LUMINANCE);
	const dark = contrastRatio(luminance, DARK_TEXT_LUMINANCE);
	const lightWins = light >= dark;
	return {
		text: lightWins ? SWATCH_TEXT.LIGHT : SWATCH_TEXT.DARK,
		ratio:
			Math.floor((lightWins ? light : dark) * RATIO_PRECISION) /
			RATIO_PRECISION,
	};
};
