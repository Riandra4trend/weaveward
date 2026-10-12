import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { NO_ARTICLE_FILTERS } from "./article-query";
import {
	categoryOptions,
	filterArticles,
	searchTerms,
	type TArticleSearchable,
} from "./filter-articles";

const item = (overrides: Partial<TArticleSearchable>): TArticleSearchable => ({
	slug: "slug",
	title: "Title",
	excerpt: "Excerpt",
	category: "Data",
	categorySlug: "data",
	tags: [],
	service: "web-apps",
	...overrides,
});

const ITEMS: readonly TArticleSearchable[] = [
	item({
		slug: "agents",
		title: "AI agents in operations",
		tags: ["Automation"],
		service: "ai-solutions",
	}),
	item({
		slug: "dashboards",
		title: "Dashboards that people use",
		excerpt: "Practical data views",
	}),
	item({
		slug: "apps",
		title: "Mobile apps",
		category: "Mobile",
		categorySlug: "mobile",
		service: "mobile-apps",
	}),
];

const slugs = (items: readonly TArticleSearchable[]): readonly string[] =>
	A.map(items, (value: TArticleSearchable): string => value.slug);

describe("searchTerms", (): void => {
	it("lowercases and splits on any whitespace", (): void => {
		expect(searchTerms("  AI   Agents\tGuide ")).toEqual([
			"ai",
			"agents",
			"guide",
		]);
		expect(searchTerms("   ")).toEqual([]);
	});
});

describe("filterArticles", (): void => {
	it("returns everything without filters", (): void => {
		expect(slugs(filterArticles(ITEMS, NO_ARTICLE_FILTERS))).toEqual([
			"agents",
			"dashboards",
			"apps",
		]);
	});

	it("requires every search term across title, excerpt, category and tags", (): void => {
		expect(
			slugs(
				filterArticles(ITEMS, {
					...NO_ARTICLE_FILTERS,
					search: "automation operations",
				}),
			),
		).toEqual(["agents"]);
		expect(
			slugs(
				filterArticles(ITEMS, {
					...NO_ARTICLE_FILTERS,
					search: "practical data",
				}),
			),
		).toEqual(["dashboards"]);
	});

	it("matches category slugs exactly and tags without case", (): void => {
		expect(
			slugs(
				filterArticles(ITEMS, { ...NO_ARTICLE_FILTERS, category: "mobile" }),
			),
		).toEqual(["apps"]);
		expect(
			slugs(
				filterArticles(ITEMS, { ...NO_ARTICLE_FILTERS, tag: "automation" }),
			),
		).toEqual(["agents"]);
	});

	it("matches the service slug", (): void => {
		expect(
			slugs(
				filterArticles(ITEMS, {
					...NO_ARTICLE_FILTERS,
					service: "mobile-apps",
				}),
			),
		).toEqual(["apps"]);
	});
});

describe("categoryOptions", (): void => {
	it("lists each category once, sorted by name", (): void => {
		expect(categoryOptions(ITEMS)).toEqual([
			{ slug: "data", name: "Data" },
			{ slug: "mobile", name: "Mobile" },
		]);
	});
});
