import { A } from "@mobily/ts-belt";
import type { TProductPaletteSwatch } from "@/lib/marketplace";

const FULL_HEX = /^#[0-9a-fA-F]{6}$/;
const PICKER_FALLBACK = "#000000";

const BLANK_SWATCH: TProductPaletteSwatch = {
	name: "",
	hex: PICKER_FALLBACK,
	role: "",
};

export const pickerHex = (hex: string): string =>
	FULL_HEX.test(hex) ? hex : PICKER_FALLBACK;

export const withSwatch = (
	palette: readonly TProductPaletteSwatch[],
	index: number,
	patch: Partial<TProductPaletteSwatch>,
): TProductPaletteSwatch[] => [
	...A.updateAt(
		palette,
		index,
		(swatch: TProductPaletteSwatch): TProductPaletteSwatch => ({
			...swatch,
			...patch,
		}),
	),
];

export const withoutSwatch = (
	palette: readonly TProductPaletteSwatch[],
	index: number,
): TProductPaletteSwatch[] => [...A.removeAt(palette, index)];

export const withNewSwatch = (
	palette: readonly TProductPaletteSwatch[],
): TProductPaletteSwatch[] => [...A.append(palette, BLANK_SWATCH)];
