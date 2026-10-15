import type { TArticle } from "@/content/types";
import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { NO_ARTICLE_FILTERS } from "./article-query";
import {
	categoryHubPath,
	hasCategory,
	latestArticle,
	matchingTag,
	relatedArticles,
	tagSlug,
} from "./article-selection";

const article = (overrides: Partial<TArticle>): TArticle => ({
	slug: "slug",
	title: "Title",
	excerpt: "Excerpt",
	category: "Data",
	categorySlug: "data",
	tags: [],
	service: "web-apps",
	date: "2026-01-01",
	updated: "2026-01-01",
	readingMinutes: 4,
	html: "",
	toc: [],
	...overrides,
});

const slugs = (articles: readonly TArticle[]): readonly string[] =>
	A.map(articles, (value: TArticle): string => value.slug);

describe("latestArticle", (): void => {
	it("picks the newest date, then the first title", (): void => {
		const articles = [
			article({ slug: "old", date: "2025-12-01" }),
			article({ slug: "b", title: "Beta", date: "2026-03-01" }),
			article({ slug: "a", title: "Alpha", date: "2026-03-01" }),
		];
		expect(latestArticle(articles)?.slug).toBe("a");
		expect(latestArticle([])).toBeUndefined();
	});
});

describe("relatedArticles", (): void => {
	it("prefers the same category, then the same service, and keeps three", (): void => {
		const current = article({
			slug: "current",
			categorySlug: "data",
			service: "ai-solutions",
		});
		const articles = [
			current,
			article({
				slug: "other",
				categorySlug: "mobile",
				service: "mobile-apps",
			}),
			article({
				slug: "same-service",
				categorySlug: "mobile",
				service: "ai-solutions",
			}),
			article({
				slug: "same-category",
				categorySlug: "data",
				service: "web-apps",
			}),
			article({
				slug: "same-both",
				categorySlug: "data",
				service: "ai-solutions",
			}),
		];
		expect(slugs(relatedArticles(articles, current))).toEqual([
			"same-both",
			"same-category",
			"same-service",
		]);
	});
});

describe("tag and category lookups", (): void => {
	const articles = [
		article({ tags: ["AI & Data", "Retail"], categorySlug: "data" }),
	];

	it("slugs tags the same way as the tag route", (): void => {
		expect(tagSlug("AI & Data")).toBe("ai-data");
		expect(tagSlug("  Edge--case  ")).toBe("edge-case");
	});

	it("finds a tag by slug or by name without case", (): void => {
		expect(matchingTag(articles, "ai-data")).toBe("AI & Data");
		expect(matchingTag(articles, "RETAIL")).toBe("Retail");
		expect(matchingTag(articles, "missing")).toBeUndefined();
	});

	it("checks whether a category exists", (): void => {
		expect(hasCategory(articles, "data")).toBe(true);
		expect(hasCategory(articles, "mobile")).toBe(false);
	});

	it("sends a query that only names a known category to its hub", (): void => {
		const category = { ...NO_ARTICLE_FILTERS, category: "data" };
		expect(categoryHubPath(articles, category)).toBe("/blog/category/data");
		expect(
			categoryHubPath(articles, { ...category, search: "kpi" }),
		).toBeUndefined();
		expect(
			categoryHubPath(articles, { ...category, tag: "Retail" }),
		).toBeUndefined();
		expect(
			categoryHubPath(articles, { ...category, category: "mobile" }),
		).toBeUndefined();
		expect(categoryHubPath(articles, NO_ARTICLE_FILTERS)).toBeUndefined();
	});
});
