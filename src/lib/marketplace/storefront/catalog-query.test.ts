import { describe, expect, it } from "vitest";
import { CATALOG_FILTER, CATALOG_SORT } from "../constants/catalog";
import {
	catalogHref,
	catalogStateFromSearchParams,
	DEFAULT_CATALOG_STATE,
	isFilteredCatalog,
	parseCatalogFilters,
	toggleCatalogFilter,
} from "./catalog-query";

describe("catalogStateFromSearchParams", () => {
	it("returns the defaults for an empty query", () => {
		expect(catalogStateFromSearchParams({})).toEqual(DEFAULT_CATALOG_STATE);
	});

	it("parses every parameter", () => {
		expect(
			catalogStateFromSearchParams({
				q: "  shop  ",
				filter: "design,e-commerce",
				category: "booking",
				min: "100000",
				max: "900000",
				sort: "price-asc",
				page: "3",
			}),
		).toEqual({
			query: "shop",
			filters: [CATALOG_FILTER.ECOMMERCE, CATALOG_FILTER.DESIGN_ONLY],
			categorySlug: "booking",
			minPriceIdr: 100_000,
			maxPriceIdr: 900_000,
			sort: CATALOG_SORT.PRICE_ASC,
			page: 3,
		});
	});

	it("drops invalid values instead of failing", () => {
		const state = catalogStateFromSearchParams({
			filter: ["unknown", "bundle"],
			category: "Not A Slug",
			min: "-5",
			max: "abc",
			sort: "random",
			page: "0",
		});
		expect(state.filters).toEqual([CATALOG_FILTER.BUNDLE]);
		expect(state.categorySlug).toBeNull();
		expect(state.minPriceIdr).toBeNull();
		expect(state.maxPriceIdr).toBeNull();
		expect(state.sort).toBe(CATALOG_SORT.FEATURED);
		expect(state.page).toBe(1);
	});

	it("swaps a reversed price range", () => {
		const state = catalogStateFromSearchParams({ min: "500", max: "100" });
		expect([state.minPriceIdr, state.maxPriceIdr]).toEqual([100, 500]);
	});

	it("accepts repeated filter parameters from a plain form submit", () => {
		expect(parseCatalogFilters(["source", "existing"])).toEqual([
			CATALOG_FILTER.EXISTING,
			CATALOG_FILTER.SOURCE_ONLY,
		]);
	});
});

describe("catalogHref", () => {
	it("omits defaults", () => {
		expect(catalogHref(DEFAULT_CATALOG_STATE, {})).toBe("/marketplace/catalog");
	});

	it("resets the page when another value changes", () => {
		const state = { ...DEFAULT_CATALOG_STATE, page: 4 };
		expect(catalogHref(state, { sort: CATALOG_SORT.NEWEST })).toBe(
			"/marketplace/catalog?sort=newest",
		);
		expect(catalogHref(state, { page: 2 })).toBe("/marketplace/catalog?page=2");
	});

	it("round-trips through the parser", () => {
		const state = {
			...DEFAULT_CATALOG_STATE,
			query: "kopi",
			filters: [CATALOG_FILTER.TEMPLATE, CATALOG_FILTER.BUNDLE],
			minPriceIdr: 0,
			page: 2,
		};
		const href = catalogHref(state, { page: 2 });
		const params = Object.fromEntries(
			new URL(href, "https://x.test").searchParams,
		);
		expect(catalogStateFromSearchParams(params)).toEqual(state);
	});
});

describe("filters", () => {
	it("toggles in canonical order", () => {
		expect(
			toggleCatalogFilter([CATALOG_FILTER.BUNDLE], CATALOG_FILTER.ECOMMERCE),
		).toEqual([CATALOG_FILTER.ECOMMERCE, CATALOG_FILTER.BUNDLE]);
		expect(
			toggleCatalogFilter([CATALOG_FILTER.BUNDLE], CATALOG_FILTER.BUNDLE),
		).toEqual([]);
	});

	it("treats sort and page as unfiltered", () => {
		expect(
			isFilteredCatalog({
				...DEFAULT_CATALOG_STATE,
				sort: CATALOG_SORT.POPULAR,
				page: 3,
			}),
		).toBe(false);
		expect(
			isFilteredCatalog({ ...DEFAULT_CATALOG_STATE, maxPriceIdr: 1 }),
		).toBe(true);
	});
});
