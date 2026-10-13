import type { TDesignSwatch } from "@/content/case-study-types";
import { A, O, S } from "@mobily/ts-belt";
import { optionalText, records, text } from "./fields";

const HEX_COLOUR = /^#[\da-f]{6}$/i;

export const MIN_PALETTE_SWATCHES = 2;

export const MAX_PALETTE_SWATCHES = 8;

const trimmed = (value: unknown): string => S.trim(text(value));

const swatch = (item: Record<string, unknown>): TDesignSwatch | undefined => {
	const name = trimmed(item.name);
	const hex = S.toLowerCase(trimmed(item.hex));
	return S.isEmpty(name) || O.isNone(S.match(hex, HEX_COLOUR))
		? undefined
		: { name, hex, role: optionalText(trimmed(item.role)) };
};

export const designPalette = (value: unknown): TDesignSwatch[] | undefined => {
	const swatches = A.take(
		A.filterMap(records(value), swatch),
		MAX_PALETTE_SWATCHES,
	);
	return A.length(swatches) < MIN_PALETTE_SWATCHES ? undefined : [...swatches];
};
