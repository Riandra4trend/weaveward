import type { TCmsArticle, TCmsOverride } from "@/lib/cms";
import { A, S } from "@mobily/ts-belt";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getArticleSource } from "./article-source";
import { getArticleSummaries } from "./articles";
import { PRERENDERED_ARTICLES } from "./prerendered";

const cms = vi.hoisted((): { overrides: TCmsOverride[] } => ({
	overrides: [],
}));

vi.mock(
	"@/lib/cms",
	(): Record<string, unknown> => ({
		CMS_ARTICLE_STATUS: { DRAFT: "draft", PUBLISHED: "published" },
		cmsPublicationDate: (instant: string): string => S.slice(instant, 0, 10),
		listCmsOverrides: async (): Promise<TCmsOverride[]> => cms.overrides,
	}),
);

const original = PRERENDERED_ARTICLES[0];

const cmsArticle = (fields: Partial<TCmsArticle>): TCmsArticle => ({
	id: "a1",
	version: 1,
	title: "CMS guide",
	slug: original.slug,
	bodyMarkdown: "## From the CMS\n\nBody.",
	excerpt: "Excerpt",
	category: "Data & Analytics",
	tags: ["cms"],
	service: "web-apps",
	thumbnail: "",
	thumbnailAlt: "",
	metaTitle: "",
	metaDescription: "",
	status: "published",
	publishedAt: "2030-01-01T00:00:00.000Z",
	updatedAt: "2030-01-02T10:00:00.000Z",
	date: "2030-01-01",
	sourceSlug: original.slug,
	...fields,
});

const override = (
	article: TCmsArticle | null,
	deleted = false,
): TCmsOverride => ({
	id: "o1",
	slug: original.slug,
	sourceSlug: original.slug,
	version: 1,
	deleted,
	updatedAt: "2030-01-02T10:00:00.000Z",
	article,
});

describe("getArticleSource", (): void => {
	beforeEach((): void => {
		cms.overrides = [];
	});

	it("serves the repository Markdown source when the CMS is empty", async (): Promise<void> => {
		const source = await getArticleSource(original.slug);
		expect(source?.article.title).toBe(original.title);
		expect(source?.markdown).not.toContain("<p>");
		expect(await getArticleSource("missing-article")).toBeUndefined();
	});

	it("prefers a published override and hides drafts and deletions", async (): Promise<void> => {
		cms.overrides = [override(cmsArticle({}))];
		const published = await getArticleSource(original.slug);
		expect(published?.markdown).toBe("## From the CMS\n\nBody.");
		expect(published?.article.updated).toBe("2030-01-02");
		cms.overrides = [override(cmsArticle({ status: "draft" }))];
		expect(await getArticleSource(original.slug)).toBeUndefined();
		cms.overrides = [override(null, true)];
		expect(await getArticleSource(original.slug)).toBeUndefined();
	});
});

describe("getArticleSummaries", (): void => {
	beforeEach((): void => {
		cms.overrides = [];
	});

	it("matches the library without rendering CMS Markdown", async (): Promise<void> => {
		expect(await getArticleSummaries()).toBe(PRERENDERED_ARTICLES);
		cms.overrides = [
			override(cmsArticle({ slug: "future-guide", date: "2099-01-01" })),
		];
		const summaries = await getArticleSummaries();
		expect(summaries[0].slug).toBe("future-guide");
		expect(summaries[0]).not.toHaveProperty("html");
		expect(A.length(summaries)).toBe(A.length(PRERENDERED_ARTICLES));
	});
});
