import { describe, expect, it } from "vitest";
import { ARTICLE_QUERY } from "../_constants/article-query";
import {
	articleFilterPath,
	articleFiltersFrom,
	filtersKey,
	hasActiveFilter,
	NO_ARTICLE_FILTERS,
} from "./article-query";

describe("articleFiltersFrom", (): void => {
	it("reads the four filter keys and ignores repeated or missing values", (): void => {
		expect(
			articleFiltersFrom({
				search: "ai agents",
				category: "data",
				tag: ["a", "b"],
				other: "x",
			}),
		).toEqual({
			search: "ai agents",
			category: "data",
			tag: "",
			service: "",
		});
	});
});

describe("hasActiveFilter", (): void => {
	it("is false for empty or whitespace values", (): void => {
		expect(hasActiveFilter(NO_ARTICLE_FILTERS)).toBe(false);
		expect(hasActiveFilter({ ...NO_ARTICLE_FILTERS, search: "   " })).toBe(
			false,
		);
	});

	it("is true when any filter carries text", (): void => {
		expect(
			hasActiveFilter({ ...NO_ARTICLE_FILTERS, service: "web-apps" }),
		).toBe(true);
	});
});

describe("filtersKey", (): void => {
	it("joins the filters in a stable order", (): void => {
		expect(
			filtersKey({ search: "s", category: "c", tag: "t", service: "v" }),
		).toBe("s-c-t-v");
	});
});

describe("articleFilterPath", (): void => {
	it("builds an encoded articles query path", (): void => {
		expect(articleFilterPath(ARTICLE_QUERY.TAG, "AI & data")).toBe(
			"/blog?tag=AI%20%26%20data",
		);
	});
});
