import { describe, expect, it } from "vitest";
import { paginationItems } from "./pagination";

describe("paginationItems", () => {
	it("is empty for a single page", () => {
		expect(paginationItems(1, 1)).toEqual([]);
		expect(paginationItems(1, 0)).toEqual([]);
	});

	it("lists short ranges fully", () => {
		expect(paginationItems(2, 3)).toEqual([1, 2, 3]);
	});

	it("collapses gaps around the current page", () => {
		expect(paginationItems(5, 10)).toEqual([1, null, 4, 5, 6, null, 10]);
		expect(paginationItems(1, 10)).toEqual([1, 2, null, 10]);
		expect(paginationItems(10, 10)).toEqual([1, null, 9, 10]);
	});
});
