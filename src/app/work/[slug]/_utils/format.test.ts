import { describe, expect, it } from "vitest";
import { stepColumns } from "./format";

describe("stepColumns", (): void => {
	it.each([
		[1, 1],
		[2, 2],
		[3, 3],
		[4, 2],
		[5, 3],
		[6, 3],
	])(
		"lays out %i steps in %i columns without a lone step on the last row",
		(count: number, columns: number): void => {
			expect(stepColumns(count)).toBe(columns);
		},
	);
});
