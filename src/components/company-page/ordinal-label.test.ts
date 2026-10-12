import { describe, expect, it } from "vitest";
import { ordinalLabel } from "./ordinal-label";

describe("ordinalLabel", (): void => {
	it("numbers from one with two digits", (): void => {
		expect(ordinalLabel(0)).toBe("01");
		expect(ordinalLabel(8)).toBe("09");
		expect(ordinalLabel(9)).toBe("10");
	});
});
