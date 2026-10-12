import { absoluteUrl, site } from "@/content/site";
import type { TArticle } from "@/content/types";
import { CONTENT_TYPE, HTTP_HEADER, HTTP_STATUS } from "@/shared/http";
import { S } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { escapeXml, rssFeed, rssResponse } from "./rss-feed";

const article = (overrides: Partial<TArticle>): TArticle => ({
	slug: "slug",
	title: "Title",
	excerpt: "Excerpt",
	category: "Data",
	categorySlug: "data",
	tags: [],
	service: "web-apps",
	date: "2026-02-03",
	updated: "2026-02-03",
	readingMinutes: 4,
	html: "",
	toc: [],
	...overrides,
});

describe("escapeXml", (): void => {
	it("escapes the five XML special characters", (): void => {
		expect(escapeXml(`<a href="x">Tom & Jerry's</a>`)).toBe(
			"&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&apos;s&lt;/a&gt;",
		);
	});
});

describe("rssFeed", (): void => {
	it("names the feed Weaveward Articles and lists items in order", (): void => {
		const feed = rssFeed([
			article({ slug: "first", title: "R&D <basics>" }),
			article({ slug: "second", title: "Second" }),
		]);
		const firstUrl = absoluteUrl("/blog/first");
		expect(
			S.startsWith(
				feed,
				'<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel>',
			),
		).toBe(true);
		expect(feed).toContain("<title>Weaveward Articles</title>");
		expect(feed).toContain(`<link>${absoluteUrl("/blog")}</link>`);
		expect(feed).toContain(
			`<description>${escapeXml(site.description)}</description><language>en</language>`,
		);
		expect(feed).toContain(
			`<item><title>R&amp;D &lt;basics&gt;</title><link>${firstUrl}</link><guid>${firstUrl}</guid><description>Excerpt</description><pubDate>Tue, 03 Feb 2026 00:00:00 GMT</pubDate></item>`,
		);
		expect(feed).toMatch(/\/blog\/first<\/link>.*\/blog\/second<\/link>/);
		expect(S.endsWith(feed, "</channel></rss>")).toBe(true);
	});
});

describe("rssResponse", (): void => {
	it("serves RSS with its content type", async (): Promise<void> => {
		const response = rssResponse([article({})]);
		expect(response.status).toBe(HTTP_STATUS.OK);
		expect(response.headers.get(HTTP_HEADER.CONTENT_TYPE)).toBe(
			CONTENT_TYPE.RSS,
		);
		expect(await response.text()).toContain("<rss");
	});
});
