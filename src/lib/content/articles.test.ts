import type { TArticle } from "@/content/types";
import type { TCmsArticle, TCmsOverride } from "@/lib/cms";
import { A, O, S } from "@mobily/ts-belt";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getArticles } from "./articles";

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

const cmsArticle = (fields: Partial<TCmsArticle>): TCmsArticle => ({
	id: "a1",
	version: 1,
	title: "CMS guide",
	slug: "cms-guide",
	bodyMarkdown: "## Heading\n\nBody text.",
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
	...fields,
});

const cmsOverride = (fields: Partial<TCmsOverride>): TCmsOverride => ({
	id: "o1",
	slug: "cms-guide",
	version: 1,
	deleted: false,
	updatedAt: "2030-01-02T10:00:00.000Z",
	article: cmsArticle({}),
	...fields,
});

const slugs = (articles: readonly TArticle[]): readonly string[] =>
	A.map(articles, (article: TArticle): string => article.slug);

const isNewestFirst = (articles: readonly TArticle[]): boolean =>
	A.every(
		A.range(1, A.length(articles) - 1),
		(index: number): boolean =>
			articles[index - 1].date > articles[index].date ||
			(articles[index - 1].date === articles[index].date &&
				articles[index - 1].title.localeCompare(articles[index].title) <= 0),
	);

const RENDER_TIMEOUT_MS = 60_000;

describe("getArticles with CMS overrides", {
	timeout: RENDER_TIMEOUT_MS,
}, (): void => {
	beforeEach((): void => {
		cms.overrides = [];
	});

	it("returns the repository library, newest first, when the CMS is empty", async (): Promise<void> => {
		const articles = await getArticles();
		expect(A.length(articles)).toBeGreaterThan(100);
		expect(isNewestFirst(articles)).toBe(true);
	});

	it("replaces a repository article with its published override", async (): Promise<void> => {
		const original = (await getArticles())[0];
		cms.overrides = [
			cmsOverride({
				slug: original.slug,
				sourceSlug: original.slug,
				article: cmsArticle({
					slug: original.slug,
					sourceSlug: original.slug,
					title: "Replaced title",
				}),
			}),
		];
		const articles = await getArticles();
		const replaced = O.toUndefined(
			A.find(
				articles,
				(article: TArticle): boolean => article.slug === original.slug,
			),
		);
		expect(A.length(articles)).toBe(A.length(await getArticles()));
		expect(replaced).toMatchObject({
			title: "Replaced title",
			category: "Data & Analytics",
			categorySlug: "data-and-analytics",
			date: "2030-01-01",
			updated: "2030-01-02",
			thumbnail: undefined,
			thumbnailAlt: undefined,
			metaTitle: undefined,
			metaDescription: undefined,
		});
		expect(replaced?.html).toBe(
			'<h2 id="heading">Heading</h2>\n<p>Body text.</p>',
		);
		expect(replaced?.toc).toEqual([{ id: "heading", text: "Heading" }]);
	});

	it("hides a repository article behind a draft or deleted override", async (): Promise<void> => {
		const library = await getArticles();
		const hidden = library[1].slug;
		cms.overrides = [
			cmsOverride({
				sourceSlug: hidden,
				article: cmsArticle({ slug: hidden, status: "draft" }),
			}),
		];
		expect(slugs(await getArticles())).not.toContain(hidden);
		cms.overrides = [
			cmsOverride({ sourceSlug: hidden, deleted: true, article: null }),
		];
		const afterDelete = await getArticles();
		expect(slugs(afterDelete)).not.toContain(hidden);
		expect(A.length(afterDelete)).toBe(A.length(library) - 1);
	});

	it("adds new published CMS articles in date order", async (): Promise<void> => {
		const library = await getArticles();
		cms.overrides = [
			cmsOverride({
				article: cmsArticle({ slug: "future-guide", date: "2099-01-01" }),
			}),
			cmsOverride({
				id: "o2",
				article: cmsArticle({ slug: "draft-guide", status: "draft" }),
			}),
		];
		const articles = await getArticles();
		expect(articles[0].slug).toBe("future-guide");
		expect(slugs(articles)).not.toContain("draft-guide");
		expect(A.length(articles)).toBe(A.length(library) + 1);
		expect(isNewestFirst(articles)).toBe(true);
	});
});
