import { articleCategoryIntros } from "@/content/article-categories";
import type { TArticle } from "@/content/types";
import { A, D } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { articleCategory } from "./article-categories";
import { PRERENDERED_ARTICLES } from "./prerendered";

const article = (overrides: Partial<TArticle>): TArticle => ({
	slug: "slug",
	title: "Title",
	excerpt: "Excerpt",
	category: "AI",
	categorySlug: "ai",
	tags: [],
	service: "ai-solutions",
	date: "2026-01-01",
	updated: "2026-01-01",
	readingMinutes: 4,
	html: "",
	toc: [],
	...overrides,
});

const slugOf = (value: TArticle): string => value.slug;

describe("articleCategory", (): void => {
	const articles = [
		article({ slug: "rag" }),
		article({
			slug: "kpi",
			category: "Data & Dashboards",
			categorySlug: "data-and-dashboards",
		}),
		article({ slug: "agents" }),
		article({
			slug: "fresh",
			category: "CMS Quality",
			categorySlug: "cms-quality",
		}),
	];

	it("gathers the category's articles in order under its editorial intro", (): void => {
		const category = articleCategory(articles, "ai");
		expect(category?.slug).toBe("ai");
		expect(category?.name).toBe("AI");
		expect(category?.intro).toBe(articleCategoryIntros.ai);
		expect(A.map(category?.articles ?? [], slugOf)).toEqual(["rag", "agents"]);
	});

	it("words a generic intro for a category created in the CMS", (): void => {
		expect(articleCategory(articles, "cms-quality")?.intro).toBe(
			"Practical articles on CMS Quality from the Weaveward team, written for the decisions you actually need to make.",
		);
	});

	it("finds nothing for a category no article uses", (): void => {
		expect(articleCategory(articles, "mobile-apps")).toBeUndefined();
	});

	it("has an editorial intro for every repository category", (): void => {
		const categories = A.uniq(
			A.map(
				PRERENDERED_ARTICLES,
				(value: TArticle): string => value.categorySlug,
			),
		);
		expect(
			A.reject(categories, (slug: string): boolean =>
				A.includes(D.keys(articleCategoryIntros), slug),
			),
		).toEqual([]);
	});
});
