import { LICENSE_TIER } from "@/lib/marketplace/constants/product";
import type { TStorefrontLicense } from "@/lib/marketplace/storefront/types";
import { A, S } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import {
	exampleNote,
	licenseView,
	multiplierFactor,
	termsParagraphs,
} from "./license-view";

const NBSP = /\u00a0/g;
const SPACE = " ";

const plain = (text: string): string => S.replaceByRe(text, NBSP, SPACE);

const commercial: TStorefrontLicense = {
	tier: LICENSE_TIER.COMMERCIAL,
	name: "Commercial",
	multiplierBp: 15_000,
	summary: "One end product for your own business or one client.",
	terms: "First paragraph.\n\n  Second paragraph\nstill second.\r\n\r\n\n",
};

describe("multiplierFactor", (): void => {
	it("turns basis points into a short factor", (): void => {
		expect(multiplierFactor(10_000)).toBe("1");
		expect(multiplierFactor(15_000)).toBe("1.5");
		expect(multiplierFactor(30_000)).toBe("3");
		expect(multiplierFactor(50_000)).toBe("5");
		expect(multiplierFactor(13_333)).toBe("1.33");
	});
});

describe("termsParagraphs", (): void => {
	it("splits on blank lines and drops empty parts", (): void => {
		expect(termsParagraphs(commercial.terms)).toEqual([
			"First paragraph.",
			"Second paragraph\nstill second.",
		]);
		expect(termsParagraphs("  ")).toEqual([]);
	});
});

describe("licenseView", (): void => {
	it("labels the multiplier and prices the website examples", (): void => {
		const view = licenseView(commercial);
		expect(view.anchor).toBe("license-commercial");
		expect(view.multiplier).toBe("1.5x the base price");
		expect(view.multiplierShort).toBe("1.5x");
		expect(A.map(view.examples, plain)).toEqual(["Rp 673.500", "Rp 2.685.000"]);
		expect(plain(exampleNote())).toContain("Rp 449.000");
		expect(plain(exampleNote())).toContain("Rp 1.790.000");
	});
});
