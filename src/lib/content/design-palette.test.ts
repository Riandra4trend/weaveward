import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import {
	designPalette,
	MAX_PALETTE_SWATCHES,
	MIN_PALETTE_SWATCHES,
} from "./design-palette";

const BASALT = { name: "Basalt", hex: "#1c1917", role: "Text and icons" };

const CHALK = { name: "Chalk", hex: "#fafaf9", role: "Page background" };

const numberedSwatch = (index: number): Record<string, unknown> => ({
	name: `Swatch ${index + 1}`,
	hex: "#0066fb",
});

describe("designPalette", (): void => {
	it("keeps valid swatches, trims text and lowercases the hex", (): void => {
		expect(
			designPalette([
				{ name: " Basalt ", hex: " #1C1917 ", role: " Text and icons " },
				CHALK,
			]),
		).toEqual([BASALT, CHALK]);
	});

	it("keeps a swatch without a role", (): void => {
		const palette = designPalette([BASALT, { name: "Chalk", hex: "#fafaf9" }]);
		expect(palette?.[1]).toEqual({ name: "Chalk", hex: "#fafaf9" });
		expect(palette?.[1].role).toBeUndefined();
	});

	it("drops swatches with an invalid hex or no name", (): void => {
		expect(
			designPalette([
				BASALT,
				{ name: "Short", hex: "#abc" },
				{ name: "No hash", hex: "1c1917" },
				{ name: "Not hex", hex: "#12345g" },
				{ name: "Too long", hex: "#1c19170" },
				{ name: "Named colour", hex: "red" },
				{ name: "Number", hex: 1842455 },
				{ name: "", hex: "#ffffff" },
				{ hex: "#000000" },
				"#000000",
				CHALK,
			]),
		).toEqual([BASALT, CHALK]);
	});

	it("keeps at most eight swatches", (): void => {
		const palette = designPalette(
			A.makeWithIndex(MAX_PALETTE_SWATCHES + 2, numberedSwatch),
		);
		expect(MAX_PALETTE_SWATCHES).toBe(8);
		expect(A.length(palette ?? [])).toBe(MAX_PALETTE_SWATCHES);
		expect(palette?.[0].name).toBe("Swatch 1");
	});

	it("returns nothing below two valid swatches or for a non-list field", (): void => {
		expect(MIN_PALETTE_SWATCHES).toBe(2);
		expect(designPalette([BASALT, { name: "Short", hex: "#abc" }])).toBe(
			undefined,
		);
		expect(designPalette([])).toBeUndefined();
		expect(designPalette(undefined)).toBeUndefined();
		expect(designPalette(BASALT)).toBeUndefined();
	});
});
