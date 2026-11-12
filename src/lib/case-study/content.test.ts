import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { A, S } from "@mobily/ts-belt";
import matter from "gray-matter";
import { describe, expect, it } from "vitest";
import { parseCaseStudySections } from "./parse";
import {
	CASE_STUDY_LINK_KIND,
	CASE_STUDY_SECTION_KIND,
	type TCaseStudyLink,
	type TCaseStudySection,
	type TCaseStudyStep,
} from "./types";

const WORK_FOLDER = fileURLToPath(
	new URL("../../../content/work", import.meta.url),
);

const CANONICAL_ORDER: readonly string[] = [
	CASE_STUDY_SECTION_KIND.CHALLENGE,
	CASE_STUDY_SECTION_KIND.BUILT,
	CASE_STUDY_SECTION_KIND.APPROACH,
	CASE_STUDY_SECTION_KIND.ENGINEERING,
	CASE_STUDY_SECTION_KIND.DESIGN,
	CASE_STUDY_SECTION_KIND.FIT,
];

const MIN_STEP_WORDS = 2;

const MAX_STEP_WORDS = 5;

const EM_DASH = String.fromCodePoint(0x2014);

const MARKDOWN_EXTENSION = ".md";

const WORD_SEPARATOR = " ";

const studyFiles = (): readonly string[] =>
	A.filter(readdirSync(WORK_FOLDER), (name: string): boolean =>
		S.endsWith(name, MARKDOWN_EXTENSION),
	);

const studyBody = (name: string): string =>
	matter(readFileSync(join(WORK_FOLDER, name), "utf8")).content;

const kinds = (sections: readonly TCaseStudySection[]): readonly string[] =>
	A.map(sections, (section: TCaseStudySection): string => section.kind);

describe("project study content", (): void => {
	it("has twenty-seven studies", (): void => {
		expect(A.length(studyFiles())).toBe(27);
	});

	it.each([...studyFiles()])(
		"%s has every canonical section once and in order",
		async (name: string): Promise<void> => {
			const sections = await parseCaseStudySections(studyBody(name));
			const canonical = A.filter(
				kinds(sections),
				(kind: string): boolean => kind !== CASE_STUDY_SECTION_KIND.OTHER,
			);
			expect(canonical).toEqual(CANONICAL_ORDER);
		},
	);

	it.each([...studyFiles()])(
		"%s has capabilities, short step titles and a contact link",
		async (name: string): Promise<void> => {
			const sections = await parseCaseStudySections(studyBody(name));
			const byKind = (kind: string): TCaseStudySection =>
				A.filter(
					sections,
					(section: TCaseStudySection): boolean => section.kind === kind,
				)[0];
			expect(
				A.length(byKind(CASE_STUDY_SECTION_KIND.BUILT).items),
			).toBeGreaterThan(0);
			const steps = byKind(CASE_STUDY_SECTION_KIND.APPROACH).steps;
			expect(A.length(steps)).toBeGreaterThan(0);
			A.forEach(steps, (step: TCaseStudyStep): void => {
				const words = A.length(S.split(step.title, WORD_SEPARATOR));
				expect(words).toBeGreaterThanOrEqual(MIN_STEP_WORDS);
				expect(words).toBeLessThanOrEqual(MAX_STEP_WORDS);
			});
			const fitLinks = byKind(CASE_STUDY_SECTION_KIND.FIT).links;
			expect(
				A.some(
					fitLinks,
					(link: TCaseStudyLink): boolean =>
						link.kind === CASE_STUDY_LINK_KIND.CONTACT,
				),
			).toBe(true);
			expect(
				A.some(
					fitLinks,
					(link: TCaseStudyLink): boolean =>
						link.kind === CASE_STUDY_LINK_KIND.SERVICE,
				),
			).toBe(true);
		},
	);

	it.each([...studyFiles()])("%s contains no em dash", (name: string): void => {
		expect(
			S.includes(readFileSync(join(WORK_FOLDER, name), "utf8"), EM_DASH),
		).toBe(false);
	});
});
