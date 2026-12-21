import { absoluteUrl } from "@/content/site";
import type { TArticle } from "@/content/types";
import { PRERENDERED_ARTICLES, PRERENDERED_CASE_STUDIES } from "@/lib/content";
import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { JSON_FEED_VERSION, jsonFeed, jsonFeedResponse } from "./feed";
import { sitemapEntries, type TSitemapEntry } from "./sitemap";

const article = (overrides: Partial<TArticle>): TArticle => ({
	slug: "guide",
	title: "Guide",
	excerpt: "Excerpt",
	category: "Data",
	categorySlug: "data",
	tags: ["data"],
	service: "web-apps",
	date: "2026-02-03",
	updated: "2026-02-10",
	readingMinutes: 4,
	html: "<p>Body</p>",
	toc: [],
	thumbnail: "/editorial/data.png",
	...overrides,
});

describe("jsonFeed", (): void => {
	it("publishes JSON Feed 1.1 items with full HTML and dates", (): void => {
		const feed = jsonFeed([article({})]);
		expect(feed.version).toBe(JSON_FEED_VERSION);
		expect(feed.feed_url).toBe(absoluteUrl("/feed.json"));
		expect(feed.items[0]).toEqual({
			id: absoluteUrl("/blog/guide"),
			url: absoluteUrl("/blog/guide"),
			title: "Guide",
			summary: "Excerpt",
			content_html: "<p>Body</p>",
			image: absoluteUrl("/editorial/data.png"),
			date_published: "2026-02-03T00:00:00+07:00",
			date_modified: "2026-02-10T00:00:00+07:00",
			tags: ["data"],
			authors: [{ name: "Weaveward", url: absoluteUrl("/") }],
			language: "en",
		});
	});

	it("keeps the newest 50 articles and serves application/feed+json", async (): Promise<void> => {
		const feed = jsonFeed(PRERENDERED_ARTICLES);
		expect(feed.items).toHaveLength(50);
		expect(feed.items[0].id).toBe(
			absoluteUrl(`/blog/${PRERENDERED_ARTICLES[0].slug}`),
		);
		const response = jsonFeedResponse([article({})]);
		expect(response.headers.get("Content-Type")).toBe(
			"application/feed+json; charset=utf-8",
		);
		expect(JSON.parse(await response.text()).version).toBe(JSON_FEED_VERSION);
	});
});

describe("sitemapEntries", (): void => {
	const entries = sitemapEntries(
		PRERENDERED_ARTICLES,
		PRERENDERED_CASE_STUDIES,
	);
	const find = (path: string): TSitemapEntry | undefined =>
		A.getBy(
			entries,
			(entry: TSitemapEntry): boolean => entry.url === absoluteUrl(path),
		) ?? undefined;

	it("lists public pages with images and accurate article dates only", (): void => {
		const categories = A.uniq(
			A.map(
				PRERENDERED_ARTICLES,
				(value: TArticle): string => value.categorySlug,
			),
		);
		expect(A.length(entries)).toBe(
			12 +
				9 +
				7 +
				A.length(PRERENDERED_CASE_STUDIES) +
				A.length(categories) +
				A.length(PRERENDERED_ARTICLES),
		);
		const first = PRERENDERED_ARTICLES[0];
		expect(find(`/blog/${first.slug}`)).toEqual({
			url: absoluteUrl(`/blog/${first.slug}`),
			lastModified: `${first.updated}T00:00:00+07:00`,
			images: [absoluteUrl(first.thumbnail ?? "")],
		});
		const study = PRERENDERED_CASE_STUDIES[0];
		expect(find(`/work/${study.slug}`)?.images).toEqual([
			absoluteUrl(study.cover ?? ""),
		]);
		expect(find("/services/web-apps")).toEqual({
			url: absoluteUrl("/services/web-apps"),
		});
		expect(find("/marketplace")).toEqual({ url: absoluteUrl("/marketplace") });
		expect(find("/marketplace/catalog")).toBeDefined();
		expect(find("/marketplace/licenses")).toBeDefined();
		expect(find("/marketplace/cart")).toBeUndefined();
		expect(find("/contact/thank-you")).toBeUndefined();
		A.forEach(entries, (entry: TSitemapEntry): void => {
			expect(entry).not.toHaveProperty("changeFrequency");
			expect(entry).not.toHaveProperty("priority");
		});
	});

	it("lists each category hub once, dated by its newest article change", (): void => {
		const hubs = A.filter(
			sitemapEntries(
				[
					article({ slug: "a", categorySlug: "ai", updated: "2026-03-01" }),
					article({
						slug: "b",
						categorySlug: "ai",
						date: "2026-04-01",
						updated: "",
					}),
					article({ slug: "c", categorySlug: "data", updated: "2026-05-01" }),
				],
				[],
			),
			(entry: TSitemapEntry): boolean => entry.url.includes("/blog/category/"),
		);
		expect(hubs).toEqual([
			{
				url: absoluteUrl("/blog/category/ai"),
				lastModified: "2026-04-01T00:00:00+07:00",
			},
			{
				url: absoluteUrl("/blog/category/data"),
				lastModified: "2026-05-01T00:00:00+07:00",
			},
		]);
	});
});
