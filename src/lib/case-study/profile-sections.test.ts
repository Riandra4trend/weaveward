import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { sectionKind } from "./headings";
import { parseCaseStudySections } from "./parse";
import { sectionOf } from "./sections.fixture";
import { CASE_STUDY_SECTION_KIND, type TCaseStudySection } from "./types";

const PROFILE_STUDY = `## How it works

### First step

Text.

## Engineering insights

Three decisions shaped the build.

- **Typed contracts.** Every request is validated once at the edge
- **Small jobs.** Slow work runs outside the request, with retries

A closing note about limits.

## Design system

A quiet interface language for long working sessions.

- **Colour.** One blue accent on neutral surfaces
- **Accessibility.** Every state has a text label

## Where this fits

Text.
`;

const kinds = (sections: readonly TCaseStudySection[]): readonly string[] =>
	A.map(sections, (section: TCaseStudySection): string => section.kind);

describe("engineering insights and design system sections", (): void => {
	it("maps both headings to their own kinds between the approach and the fit section", async (): Promise<void> => {
		const sections = await parseCaseStudySections(PROFILE_STUDY);
		expect(kinds(sections)).toEqual([
			CASE_STUDY_SECTION_KIND.APPROACH,
			CASE_STUDY_SECTION_KIND.ENGINEERING,
			CASE_STUDY_SECTION_KIND.DESIGN,
			CASE_STUDY_SECTION_KIND.FIT,
		]);
		expect(
			A.map(sections, (section: TCaseStudySection): string => section.id),
		).toEqual([
			"how-it-works",
			"engineering-insights",
			"design-system",
			"where-this-fits",
		]);
	});

	it("turns the bold-lead insights into items and keeps the other blocks", async (): Promise<void> => {
		const engineering = sectionOf(
			await parseCaseStudySections(PROFILE_STUDY),
			CASE_STUDY_SECTION_KIND.ENGINEERING,
		);
		expect(engineering.lead).toBe("<p>Three decisions shaped the build.</p>");
		expect(engineering.items).toEqual([
			{
				title: "Typed contracts",
				html: "<p>Every request is validated once at the edge</p>",
			},
			{
				title: "Small jobs",
				html: "<p>Slow work runs outside the request, with retries</p>",
			},
		]);
		expect(engineering.blocks).toEqual(["<p>A closing note about limits.</p>"]);
		expect(engineering.steps).toEqual([]);
		expect(engineering.statement).toBeUndefined();
	});

	it("reads the design system list the same way", async (): Promise<void> => {
		const design = sectionOf(
			await parseCaseStudySections(PROFILE_STUDY),
			CASE_STUDY_SECTION_KIND.DESIGN,
		);
		expect(design.lead).toBe(
			"<p>A quiet interface language for long working sessions.</p>",
		);
		expect(design.items).toEqual([
			{ title: "Colour", html: "<p>One blue accent on neutral surfaces</p>" },
			{ title: "Accessibility", html: "<p>Every state has a text label</p>" },
		]);
		expect(design.blocks).toEqual([]);
	});

	it("keeps a list without bold leads as a block", async (): Promise<void> => {
		const [design] = await parseCaseStudySections(
			"## Design system\n\nLead.\n\n- Plain one\n- Plain two\n",
		);
		expect(design.kind).toBe(CASE_STUDY_SECTION_KIND.DESIGN);
		expect(design.items).toEqual([]);
		expect(design.blocks).toEqual([
			"<ul>\n<li>Plain one</li>\n<li>Plain two</li>\n</ul>",
		]);
	});

	it("matches the new headings regardless of case and spacing", (): void => {
		expect(sectionKind("engineering  Insights")).toBe(
			CASE_STUDY_SECTION_KIND.ENGINEERING,
		);
		expect(sectionKind(" DESIGN SYSTEM ")).toBe(CASE_STUDY_SECTION_KIND.DESIGN);
		expect(sectionKind("Design systems")).toBe(CASE_STUDY_SECTION_KIND.OTHER);
	});
});

describe("proposal headings", (): void => {
	it("are not canonical build or approach sections", (): void => {
		expect(sectionKind("What we propose")).toBe(CASE_STUDY_SECTION_KIND.OTHER);
		expect(sectionKind("How it would work")).toBe(
			CASE_STUDY_SECTION_KIND.OTHER,
		);
	});
});
