import { absoluteUrl } from "@/content/site";
import { CASE_STUDY_STATUSES, type TCaseStudyStatus } from "@/content/types";
import {
	caseStudySources,
	PRERENDERED_ARTICLES,
	PRERENDERED_CASE_STUDIES,
	repositoryArticleSources,
} from "@/lib/content";
import { A, O, type Option, S } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { LLMS_ARTICLE_LIMIT, llmsText } from "./llms";
import { llmsFullText } from "./llms-full";
import { FENCED_BLOCK } from "./markdown/format";

const EM_DASH = String.fromCodePoint(0x2014);

const text = llmsText(PRERENDERED_ARTICLES, PRERENDERED_CASE_STUDIES);

const section = (name: string): string => {
	const start = text.indexOf(`\n## ${name}\n`);
	const end = text.indexOf("\n## ", start + 1);
	return text.slice(start, end === -1 ? undefined : end);
};

const entries = (name: string): number =>
	(section(name).match(/^- \[[^\]]+\]\([^)]+\)/gm) ?? []).length;

const PROSE_PART_STEP = 2;

const outsideFences = (markdown: string): string =>
	A.join(
		A.mapWithIndex(
			S.splitByRe(markdown, FENCED_BLOCK),
			(index: number, part: Option<string>): string =>
				index % PROSE_PART_STEP === 0 ? O.getWithDefault(part, "") : "",
		),
		"",
	);

describe("llmsText", (): void => {
	it("follows llmstxt.org: H1, summary blockquote, then H2 file lists", (): void => {
		expect(text.startsWith("# Weaveward\n\n> ")).toBe(true);
		expect(text).toContain("Indonesia");
		for (const email of [
			"sales@weaveward.com",
			"partnership@weaveward.com",
			"support@weaveward.com",
		]) {
			expect(text).toContain(email);
		}
		expect(text.match(/^## .+$/gm)).toEqual([
			"## Company",
			"## Services",
			"## Industries",
			"## Case studies",
			"## Technology",
			"## Marketplace",
			"## Articles",
			"## Machine-readable resources",
			"## Optional",
		]);
	});

	it("lists every page with its Markdown twin", (): void => {
		expect(entries("Services")).toBe(9);
		expect(entries("Industries")).toBe(7);
		expect(entries("Case studies")).toBe(A.length(PRERENDERED_CASE_STUDIES));
		expect(entries("Articles")).toBe(LLMS_ARTICLE_LIMIT);
		expect(entries("Optional")).toBe(
			A.length(PRERENDERED_ARTICLES) - LLMS_ARTICLE_LIMIT + 2,
		);
		expect(text).toContain(`- [Home](${absoluteUrl("/index.md")}): `);
		expect(text).toContain(`(${absoluteUrl("/services/web-apps.md")}): `);
		expect(section("Case studies")).toMatch(/\.md\): \d{4}\. /);
		A.forEach(CASE_STUDY_STATUSES, (status: TCaseStudyStatus): void => {
			expect(section("Case studies")).not.toContain(`.md): ${status}`);
		});
		expect(text).toContain(`[llms-full.txt](${absoluteUrl("/llms-full.txt")})`);
		expect(text).toContain(`(${absoluteUrl("/feed.json")})`);
		expect(text).toContain(`(${absoluteUrl("/privacy.md")})`);
		expect(text).not.toContain(EM_DASH);
	});

	it("lists the marketplace without Markdown twins", (): void => {
		expect(entries("Marketplace")).toBe(3);
		for (const path of [
			"/marketplace",
			"/marketplace/catalog",
			"/marketplace/licenses",
		]) {
			expect(section("Marketplace")).toContain(`(${absoluteUrl(path)}): `);
		}
		expect(section("Marketplace")).not.toContain(".md)");
		expect(section("Marketplace")).toContain("Midtrans");
	});
});

describe("llmsFullText", (): void => {
	it("joins the overview, services, industries, studies and articles", (): void => {
		const full = llmsFullText({
			studies: caseStudySources(),
			articles: repositoryArticleSources(),
		});
		expect(full.startsWith("# Weaveward\n\n> ")).toBe(true);
		expect(outsideFences(full).match(/^# /gm)).toHaveLength(1);
		expect(
			full.match(
				/^## (Company|Services|Industries|Case studies|Marketplace|Articles)$/gm,
			),
		).toHaveLength(6);
		expect(full).toContain(`(${absoluteUrl("/marketplace/licenses")}): `);
		expect(full).toContain("### Web apps");
		expect(full).toContain("### Retail Solutions");
		expect(full).toContain(
			`- URL: ${absoluteUrl(`/blog/${PRERENDERED_ARTICLES[0].slug}`)}`,
		);
		expect(full.match(/^- Published: /gm)).toHaveLength(
			A.length(PRERENDERED_ARTICLES),
		);
	});
});
