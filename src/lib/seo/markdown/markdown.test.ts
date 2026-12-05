import { SERVICE_BY_SLUG } from "@/content/services";
import { absoluteUrl } from "@/content/site";
import { SERVICE_SLUG, type TArticleSummary } from "@/content/types";
import {
	caseStudySources,
	PRERENDERED_CASE_STUDIES,
	repositoryArticleSources,
	type TArticleSource,
} from "@/lib/content";
import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { articleIndexMarkdown, articleMarkdown } from "./article";
import { caseStudyMarkdown } from "./case-study";
import { renderMarkdownPage, renderMarkdownSection } from "./document";
import { bulletList, link, shiftHeadings } from "./format";
import { serviceMarkdown } from "./service";
import {
	findStaticTwin,
	staticTwins,
	type TStaticTwin,
	twinPath,
	twinSegments,
} from "./static-twins";

const EM_DASH = String.fromCodePoint(0x2014);

describe("Markdown formatting", (): void => {
	it("shifts headings outside code fences only", (): void => {
		const source =
			"## Title\n\nText\n\n```md\n## Not a heading\n```\n\n### Sub";
		expect(shiftHeadings(source, 2)).toBe(
			"#### Title\n\nText\n\n```md\n## Not a heading\n```\n\n##### Sub",
		);
		expect(shiftHeadings(source, 0)).toBe(source);
	});

	it("drops the closing full stop from list items", (): void => {
		expect(bulletList(["One sentence.", "Ellipsis...", "No stop"])).toBe(
			"- One sentence\n- Ellipsis...\n- No stop",
		);
	});

	it("escapes brackets in link labels", (): void => {
		expect(link("A [draft] note", "https://example.com")).toBe(
			"[A \\[draft\\] note](https://example.com)",
		);
	});
});

describe("service twin", (): void => {
	it("renders the service as one Markdown page with its FAQ", (): void => {
		const service = SERVICE_BY_SLUG[SERVICE_SLUG.WEB_APPS];
		const page = renderMarkdownPage(
			serviceMarkdown(service, PRERENDERED_CASE_STUDIES),
		);
		expect(
			page.startsWith(`# ${service.name}\n\n> ${service.summary}\n\n`),
		).toBe(true);
		expect(page).toContain(`- URL: ${absoluteUrl("/services/web-apps")}`);
		expect(page).toContain("## Frequently asked questions");
		expect(page).toContain(`### ${service.faqs[0].question}`);
		expect(page).not.toContain(EM_DASH);
		expect(page.endsWith("\n")).toBe(true);
	});
});

describe("case study twin", (): void => {
	it("keeps the original Markdown with the stack and without the status", (): void => {
		const source = caseStudySources()[0];
		const page = renderMarkdownPage(
			caseStudyMarkdown(source.study, source.markdown),
		);
		expect(A.length(caseStudySources())).toBe(
			A.length(PRERENDERED_CASE_STUDIES),
		);
		expect(page).toContain(`# ${source.study.project}`);
		expect(page).not.toContain(`: ${source.study.status}\n`);
		expect(page).toContain(`- Technologies: ${source.study.stack[0]}`);
		expect(page).not.toContain("\r");
		expect(page).toContain(source.markdown.trim().split(/\r?\n/)[0]);
	});
});

describe("article twin", (): void => {
	it("serves the Markdown source with title, date and URL headers", (): void => {
		const source = repositoryArticleSources()[0];
		const page = renderMarkdownPage(
			articleMarkdown(source.article, source.markdown),
		);
		expect(page).toContain(`# ${source.article.title}`);
		expect(page).toContain(`- Published: ${source.article.date}`);
		expect(page).toContain(
			`- URL: ${absoluteUrl(`/blog/${source.article.slug}`)}`,
		);
		expect(page).not.toContain("<p>");
	});

	it("nests a section one level down for llms-full.txt", (): void => {
		const source = repositoryArticleSources()[0];
		const section = renderMarkdownSection(
			articleMarkdown(source.article, "## Part\n\nBody"),
			3,
		);
		expect(section).toContain(`### ${source.article.title}`);
		expect(section).toContain("#### Part");
	});

	it("lists every article in the index twin", (): void => {
		const articles = A.map(
			repositoryArticleSources(),
			(source: TArticleSource): TArticleSummary => source.article,
		);
		const page = renderMarkdownPage(articleIndexMarkdown(articles));
		expect(page.match(/^- \[/gm)).toHaveLength(A.length(articles));
	});
});

describe("static twin registry", (): void => {
	it("maps every static page to the twin path and back", (): void => {
		const paths = A.map(
			staticTwins(),
			(twin: TStaticTwin): string => twin.path,
		);
		expect(paths).toEqual(
			expect.arrayContaining([
				"/",
				"/about",
				"/contact",
				"/services",
				"/privacy",
				"/terms",
			]),
		);
		expect(A.length(paths)).toBe(
			8 + 9 + 7 + A.length(PRERENDERED_CASE_STUDIES),
		);
		expect(twinSegments("/")).toEqual(["index"]);
		expect(twinSegments("/services/web-apps")).toEqual([
			"services",
			"web-apps",
		]);
		expect(twinPath(["index"])).toBe("/");
		expect(
			findStaticTwin(["work", "finly-personal-finance-split-bill-app"])?.path,
		).toBe("/work/finly-personal-finance-split-bill-app");
		expect(findStaticTwin(["blog", "anything"])).toBeUndefined();
	});

	it("builds every static twin without empty sections", (): void => {
		A.forEach(staticTwins(), (twin: TStaticTwin): void => {
			const page = renderMarkdownPage(twin.build());
			expect(page.startsWith("# ")).toBe(true);
			expect(page).not.toMatch(/\n{3,}/);
			expect(page).not.toContain(EM_DASH);
		});
	});
});
