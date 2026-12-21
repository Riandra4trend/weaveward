"use client";

import { useCallback } from "react";
import type { TProductPaletteSwatch } from "@/lib/marketplace";
import { withNewSwatch, withoutSwatch, withSwatch } from "../_utils/palette";
import type { TProductForm } from "./use-product-form";

export type TPaletteEditor = {
	add: () => void;
	remove: (index: number) => void;
	change: (index: number, patch: Partial<TProductPaletteSwatch>) => void;
};

export const usePaletteEditor = (form: TProductForm): TPaletteEditor => {
	const palette = form.values.palette;
	const update = form.update;
	const add = useCallback(
		(): void => update({ palette: withNewSwatch(palette) }),
		[palette, update],
	);
	const remove = useCallback(
		(index: number): void => update({ palette: withoutSwatch(palette, index) }),
		[palette, update],
	);
	const change = useCallback(
		(index: number, patch: Partial<TProductPaletteSwatch>): void =>
			update({ palette: withSwatch(palette, index, patch) }),
		[palette, update],
	);
	return { add, remove, change };
};
