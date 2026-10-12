import { describe, expect, it } from "vitest";
import { CURRENT_COLOR, logoFill, relativeLuminance } from "./logo-fill";

describe("relativeLuminance", () => {
	it("follows the WCAG definition at both ends of the scale", (): void => {
		expect(relativeLuminance("000000")).toBe(0);
		expect(relativeLuminance("FFFFFF")).toBeCloseTo(1, 5);
	});
});

describe("logoFill", () => {
	it("keeps a readable brand colour", (): void => {
		expect(logoFill("F38020")).toBe("#F38020");
		expect(logoFill("0080FF")).toBe("#0080FF");
	});

	it("switches near-black brand colours to the text colour so dark mode keeps them visible", (): void => {
		expect(logoFill("000000")).toBe(CURRENT_COLOR);
		expect(logoFill("181717")).toBe(CURRENT_COLOR);
		expect(logoFill("003B57")).toBe(CURRENT_COLOR);
		expect(logoFill("013243")).toBe(CURRENT_COLOR);
	});

	it("switches near-white brand colours to the text colour so light mode keeps them visible", (): void => {
		expect(logoFill("C5F74F")).toBe(CURRENT_COLOR);
	});
});
