import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import {
	currentPage,
	hasMultiplePages,
	pageCount,
	pageLinks,
	pageSlice,
} from "./paginate";

describe("pageCount and currentPage", (): void => {
	it("counts pages of nine and keeps the requested page in range", (): void => {
		expect(pageCount(0)).toBe(0);
		expect(pageCount(9)).toBe(1);
		expect(pageCount(10)).toBe(2);
		expect(currentPage(5, 3)).toBe(3);
		expect(currentPage(2, 0)).toBe(1);
		expect(hasMultiplePages(1)).toBe(false);
		expect(hasMultiplePages(2)).toBe(true);
	});
});

describe("pageSlice", (): void => {
	it("returns the window for the page", (): void => {
		const items = A.range(1, 20);
		expect(pageSlice(items, 1)).toEqual(A.range(1, 9));
		expect(pageSlice(items, 3)).toEqual([19, 20]);
	});
});

describe("pageLinks", (): void => {
	it("lists every page when there are five or fewer", (): void => {
		expect(pageLinks(2, 3)).toEqual([
			{ page: 1, gapBefore: false },
			{ page: 2, gapBefore: false },
			{ page: 3, gapBefore: false },
		]);
	});

	it("collapses distant pages and marks the gaps", (): void => {
		expect(pageLinks(5, 10)).toEqual([
			{ page: 1, gapBefore: false },
			{ page: 4, gapBefore: true },
			{ page: 5, gapBefore: false },
			{ page: 6, gapBefore: false },
			{ page: 10, gapBefore: true },
		]);
		expect(pageLinks(1, 8)).toEqual([
			{ page: 1, gapBefore: false },
			{ page: 2, gapBefore: false },
			{ page: 8, gapBefore: true },
		]);
	});
});
