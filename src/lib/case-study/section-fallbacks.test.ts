import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { parseCaseStudySections } from "./parse";
import { PREAMBLE_SECTION_ID } from "./sections";
import { parsedStudy, sectionOf } from "./sections.fixture";
import {
	CASE_STUDY_LINK_KIND,
	CASE_STUDY_SECTION_KIND,
	type TCaseStudySection,
} from "./types";

describe("parseCaseStudySections fallbacks", (): void => {
	it("keeps the stage lead visible and the rest as blocks", async (): Promise<void> => {
		const stage = sectionOf(await parsedStudy(), CASE_STUDY_SECTION_KIND.STAGE);
		expect(stage.lead).toBe("<p>This is an internal prototype.</p>");
		expect(stage.blocks).toEqual([
			"<p>Tests were not rerun.</p>",
			"<p>No client result is claimed.</p>",
		]);
		expect(stage.items).toEqual([]);
		expect(stage.steps).toEqual([]);
	});

	it("collects known service, industry and contact links once from the fit section", async (): Promise<void> => {
		const fit = sectionOf(await parsedStudy(), CASE_STUDY_SECTION_KIND.FIT);
		expect(fit.links).toEqual([
			{
				kind: CASE_STUDY_LINK_KIND.SERVICE,
				href: "/services/ai-solutions",
				label: "AI solutions",
				slug: "ai-solutions",
			},
			{
				kind: CASE_STUDY_LINK_KIND.INDUSTRY,
				href: "/industries/retail",
				label: "retail work",
				slug: "retail",
			},
			{
				kind: CASE_STUDY_LINK_KIND.CONTACT,
				href: "/contact",
				label: "talk to us",
			},
		]);
		expect(fit.lead).toContain(
			'<a href="https://example.com" target="_blank" rel="noopener noreferrer">external</a>',
		);
	});

	it("falls back to the other kind for unknown headings", async (): Promise<void> => {
		const other = sectionOf(await parsedStudy(), CASE_STUDY_SECTION_KIND.OTHER);
		expect(other.title).toBe("Platform attribution");
		expect(other.lead).toBe(
			"<p>An upstream tool is used under its licence.</p>",
		);
		expect(other.blocks).toEqual(["<p>More attribution detail.</p>"]);
	});

	it("maps earlier heading variants to their canonical kinds", async (): Promise<void> => {
		const sections = await parseCaseStudySections(
			"## What we implemented\n\nText.\n\n## Project status\n\nText.\n\n## How this approach applies to your business\n\nText.\n\n## Where this approach fits\n\nText.\n",
		);
		expect(
			A.map(sections, (section: TCaseStudySection): string => section.kind),
		).toEqual([
			CASE_STUDY_SECTION_KIND.BUILT,
			CASE_STUDY_SECTION_KIND.STAGE,
			CASE_STUDY_SECTION_KIND.FIT,
			CASE_STUDY_SECTION_KIND.FIT,
		]);
	});

	it("parses a study with missing sections without inventing them", async (): Promise<void> => {
		const sections = await parseCaseStudySections(
			"## The challenge\n\nOne sentence only\n\n## Where this fits\n\nText.\n",
		);
		expect(
			A.map(sections, (section: TCaseStudySection): string => section.kind),
		).toEqual([CASE_STUDY_SECTION_KIND.CHALLENGE, CASE_STUDY_SECTION_KIND.FIT]);
		expect(sections[0].statement).toEqual({
			first: "One sentence only",
			rest: "",
		});
		expect(sections[1].links).toEqual([]);
	});

	it("keeps content before the first heading and handles empty documents", async (): Promise<void> => {
		const sections = await parseCaseStudySections(
			"Opening paragraph.\n\n## How it works\n\nNo subheadings here.\n",
		);
		expect(sections[0]).toMatchObject({
			kind: CASE_STUDY_SECTION_KIND.OTHER,
			id: PREAMBLE_SECTION_ID,
			title: "",
		});
		expect(sections[0].lead).toBe("<p>Opening paragraph.</p>");
		expect(sections[1]).toMatchObject({
			kind: CASE_STUDY_SECTION_KIND.APPROACH,
			steps: [],
		});
		expect(sections[1].lead).toBe("<p>No subheadings here.</p>");
		expect(await parseCaseStudySections("")).toEqual([]);
	});

	it("sanitises section HTML exactly as the article renderer does", async (): Promise<void> => {
		const sections = await parseCaseStudySections(
			"## Current stage\n\n<script>alert(1)</script>\n\n[bad](javascript:alert(1)) and <b>raw</b>.\n",
		);
		expect(sections[0].lead).toBe("<p><a>bad</a> and raw.</p>");
		expect(sections[0].blocks).toEqual([]);
	});
});
