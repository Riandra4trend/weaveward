import { absoluteUrl, site } from "@/content/site";
import type { TArticle } from "@/content/types";
import { pageAlternates, siteAlternateTypes } from "@/lib/seo/alternates";
import { describe, expect, it } from "vitest";
import {
	articleCategoryMetadata,
	articleListingMetadata,
	articleMetadata,
} from "./article-metadata";
import { articleJsonLd } from "./article-schema";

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

const PAGE_URL = absoluteUrl("/blog/guide");

describe("articleListingMetadata", (): void => {
	it("titles the listing Articles and hides filtered views from indexing", (): void => {
		expect(articleListingMetadata(false)).toEqual({
			title: "Articles",
			description:
				"Practical perspectives on software, AI, business systems and digital transformation, from the Weaveward team.",
			alternates: pageAlternates("/blog"),
		});
		expect(articleListingMetadata(true).robots).toEqual({
			index: false,
			follow: true,
		});
	});
});

describe("articleCategoryMetadata", (): void => {
	it("titles the hub after its category and keeps it indexable without a Markdown twin", (): void => {
		expect(
			articleCategoryMetadata({
				slug: "ai",
				name: "AI",
				intro: "Intro",
				articles: [],
			}),
		).toEqual({
			title: "AI articles",
			description: "Intro",
			alternates: {
				canonical: "/blog/category/ai",
				types: siteAlternateTypes(),
			},
		});
	});
});

describe("articleMetadata", (): void => {
	it("prefers the SEO fields, shares the article image and links its Markdown twin", (): void => {
		const metadata = articleMetadata(
			article({
				metaTitle: "SEO title",
				thumbnail: "/editorial/data.png",
				thumbnailAlt: "Alt",
			}),
		);
		expect(metadata.title).toBe("SEO title");
		expect(metadata.alternates).toMatchObject({
			canonical: "/blog/guide",
			types: { "text/markdown": "/blog/guide.md" },
		});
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

describe("articleJsonLd", (): void => {
	it("describes the page, the BlogPosting by the organisation and its visible FAQ", (): void => {
		const graph = articleJsonLd(
			article({
				thumbnail: "/editorial/data.png",
				tags: ["data", "ai"],
				wordCount: 900,
				faq: [{ question: "Why?", answer: "Because." }],
			}),
		);
		expect(graph["@context"]).toBe("https://schema.org");
		expect(graph["@graph"]).toEqual([
			expect.objectContaining({
				"@type": "WebPage",
				"@id": `${PAGE_URL}#webpage`,
				breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
				primaryImageOfPage: {
					"@type": "ImageObject",
					url: absoluteUrl("/editorial/data.png"),
				},
				mainEntity: { "@id": `${PAGE_URL}#article` },
			}),
			{
				"@type": "BlogPosting",
				"@id": `${PAGE_URL}#article`,
				headline: "Guide",
				description: "Excerpt",
				url: PAGE_URL,
				mainEntityOfPage: { "@id": `${PAGE_URL}#webpage` },
				inLanguage: "en",
				author: {
					"@type": "Organization",
					"@id": absoluteUrl("/#organization"),
					name: site.name,
					url: site.url,
				},
				publisher: { "@id": absoluteUrl("/#organization") },
				articleSection: "Data",
				datePublished: "2026-02-03T00:00:00+07:00",
				dateModified: "2026-02-10T00:00:00+07:00",
				image: absoluteUrl("/editorial/data.png"),
				keywords: "data, ai",
				wordCount: 900,
			},
			{
				"@type": "FAQPage",
				"@id": `${PAGE_URL}#faq`,
				url: PAGE_URL,
				mainEntity: [
					{
						"@type": "Question",
						name: "Why?",
						acceptedAnswer: { "@type": "Answer", text: "Because." },
					},
				],
			},
		]);
	});

	it("omits the FAQ page when the article has no FAQ section", (): void => {
		const nodes = articleJsonLd(article({}))["@graph"] as readonly unknown[];
		expect(nodes).toHaveLength(2);
	});
});
