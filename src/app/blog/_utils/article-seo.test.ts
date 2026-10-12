import { absoluteUrl, site } from "@/content/site";
import type { TArticle } from "@/content/types";
import { describe, expect, it } from "vitest";
import { articleListingMetadata, articleMetadata } from "./article-metadata";
import { blogPostingJsonLd } from "./article-schema";

const article = (overrides: Partial<TArticle>): TArticle => ({
	slug: "guide",
	title: "Guide",
	excerpt: "Excerpt",
	category: "Data",
	categorySlug: "data",
	tags: [],
	service: "web-apps",
	date: "2026-02-03",
	updated: "2026-02-10",
	readingMinutes: 4,
	html: "",
	toc: [],
	...overrides,
});

describe("articleListingMetadata", (): void => {
	it("titles the listing Articles and hides filtered views from indexing", (): void => {
		expect(articleListingMetadata(false)).toEqual({
			title: "Articles",
			description:
				"Practical perspectives on software, AI, business systems and digital transformation, from the Weaveward team.",
			alternates: { canonical: "/blog" },
		});
		expect(articleListingMetadata(true).robots).toEqual({
			index: false,
			follow: true,
		});
	});
});

describe("articleMetadata", (): void => {
	it("prefers the SEO fields and shares the article image", (): void => {
		const metadata = articleMetadata(
			article({
				metaTitle: "SEO title",
				thumbnail: "/editorial/data.png",
				thumbnailAlt: "Alt",
			}),
		);
		expect(metadata.title).toBe("SEO title");
		expect(metadata.alternates).toEqual({ canonical: "/blog/guide" });
		expect(metadata.openGraph).toMatchObject({
			type: "article",
			siteName: site.name,
			url: "/blog/guide",
			publishedTime: "2026-02-03",
			modifiedTime: "2026-02-10",
			images: [{ url: "/editorial/data.png", alt: "Alt" }],
		});
	});
});

describe("blogPostingJsonLd", (): void => {
	it("describes the article as a BlogPosting by the organisation", (): void => {
		expect(
			blogPostingJsonLd(article({ thumbnail: "/editorial/data.png" })),
		).toEqual({
			"@context": "https://schema.org",
			"@type": "BlogPosting",
			headline: "Guide",
			description: "Excerpt",
			datePublished: "2026-02-03",
			dateModified: "2026-02-10",
			mainEntityOfPage: absoluteUrl("/blog/guide"),
			author: { "@type": "Organization", name: site.name, url: site.url },
			publisher: { "@type": "Organization", name: site.name, url: site.url },
			image: absoluteUrl("/editorial/data.png"),
		});
	});
});
