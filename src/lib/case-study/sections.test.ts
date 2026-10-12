import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { parseCaseStudySections } from "./parse";
import { parsedStudy, sectionOf } from "./sections.fixture";
import { CASE_STUDY_SECTION_KIND, type TCaseStudySection } from "./types";

describe("parseCaseStudySections", (): void => {
	it("splits a study into typed sections in document order", async (): Promise<void> => {
		const sections = await parsedStudy();
		expect(
			A.map(sections, (section: TCaseStudySection): string => section.kind),
		).toEqual([
			CASE_STUDY_SECTION_KIND.CHALLENGE,
			CASE_STUDY_SECTION_KIND.BUILT,
			CASE_STUDY_SECTION_KIND.APPROACH,
			CASE_STUDY_SECTION_KIND.STAGE,
			CASE_STUDY_SECTION_KIND.OTHER,
			CASE_STUDY_SECTION_KIND.FIT,
		]);
		expect(
			A.map(sections, (section: TCaseStudySection): string => section.id),
		).toEqual([
			"the-challenge",
			"what-we-built",
			"how-it-works",
			"current-stage",
			"platform-attribution",
			"where-this-fits",
		]);
	});

	it("reads the challenge lead as a pull statement and supporting text", async (): Promise<void> => {
		const challenge = sectionOf(
			await parsedStudy(),
			CASE_STUDY_SECTION_KIND.CHALLENGE,
		);
		expect(challenge.title).toBe("The challenge");
		expect(challenge.statement).toEqual({
			first: "Teams lose context between tools.",
			rest: "Records sit in separate places and decisions slow down.",
		});
		expect(challenge.lead).toBe(
			"<p>Teams lose context between tools. Records sit in separate places and decisions slow down.</p>",
		);
		expect(challenge.blocks).toEqual([
			"<p>A second paragraph adds supporting detail.</p>",
		]);
	});

	it("turns the bold-lead list of the build section into capability items", async (): Promise<void> => {
		const built = sectionOf(await parsedStudy(), CASE_STUDY_SECTION_KIND.BUILT);
		expect(built.lead).toBe("<p>The prototype connects three areas:</p>");
		expect(built.items).toEqual([
			{
				title: "Shared records",
				html: '<p>One place for the <a href="/services/web-apps">data</a> the team needs</p>',
			},
			{
				title: "Review queues",
				html: "<p>Staff can approve or reject a proposal</p>",
			},
		]);
		expect(built.blocks).toEqual(["<p>A trailing note explains a limit.</p>"]);
		expect(built.statement).toBeUndefined();
	});

	it("reads loose list items and keeps lists without bold leads as blocks", async (): Promise<void> => {
		const loose = await parseCaseStudySections(
			"## What we built\n\n- **First.** Detail one\n\n- **Second.** Detail two\n",
		);
		expect(loose[0].items).toEqual([
			{ title: "First", html: "<p>Detail one</p>" },
			{ title: "Second", html: "<p>Detail two</p>" },
		]);
		const plain = await parseCaseStudySections(
			"## What we built\n\n- One\n- Two\n",
		);
		expect(plain[0].items).toEqual([]);
		expect(plain[0].blocks).toEqual([
			"<ul>\n<li>One</li>\n<li>Two</li>\n</ul>",
		]);
	});

	it("turns level three headings of the approach section into steps", async (): Promise<void> => {
		const approach = sectionOf(
			await parsedStudy(),
			CASE_STUDY_SECTION_KIND.APPROACH,
		);
		expect(approach.lead).toBe("");
		expect(approach.blocks).toEqual([]);
		expect(approach.steps).toEqual([
			{
				id: "interfaces-and-api",
				title: "Interfaces and API",
				html: "<p>React provides the interface. A FastAPI service owns the rules.</p>",
				text: "React provides the interface. A FastAPI service owns the rules.",
			},
			{
				id: "background-jobs",
				title: "Background jobs",
				html: "<p>Jobs keep slow work away from requests.</p>",
				text: "Jobs keep slow work away from requests.",
			},
		]);
	});
});
