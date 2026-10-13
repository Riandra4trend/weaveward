import { CASE_STUDY_STATUSES, type TCaseStudyStatus } from "@/content/types";
import { prerenderedConceptStudy } from "@/lib/case-study/concept-study.fixture";
import type { TCaseStudyDetail } from "@/lib/case-study/types";
import { WORK_MESSAGE } from "@/messages";
import { captures } from "@/test/markup";
import { A, S } from "@mobily/ts-belt";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it } from "vitest";
import { StudyHero } from "./study-hero";
import { StudyStory } from "./study-story";

const LEVEL_TWO_TEXT = /<h2[^>]*>([^<]+)<\/h2>/g;

const LEVEL_THREE_TEXT = /<h3[^>]*>([^<]+)<\/h3>/g;

const TERM_TEXT = /<dt[^>]*>([^<]+)<\/dt>/g;

let concept: TCaseStudyDetail;

beforeAll(async (): Promise<void> => {
	concept = await prerenderedConceptStudy();
});

const withStatus = (status: TCaseStudyStatus): TCaseStudyDetail => ({
	...concept,
	status,
});

const storyMarkup = (study: TCaseStudyDetail): string =>
	renderToStaticMarkup(createElement(StudyStory, { study }));

const heroMarkup = (study: TCaseStudyDetail): string =>
	renderToStaticMarkup(createElement(StudyHero, { study }));

const showsStatusLabel = (markup: string): boolean =>
	A.some(CASE_STUDY_STATUSES, (status: TCaseStudyStatus): boolean =>
		S.includes(markup, `>${status}<`),
	);

describe("the study page", (): void => {
	it("presents the build and the stack in the same words for every study", (): void => {
		const hero = heroMarkup(concept);
		const story = storyMarkup(concept);
		expect(hero).toContain(WORK_MESSAGE.EXPLORE_BUILD);
		expect(captures(story, LEVEL_TWO_TEXT)).toContain(
			WORK_MESSAGE.SIDEBAR_STACK,
		);
		expect(captures(story, LEVEL_THREE_TEXT)).toEqual(
			expect.arrayContaining([
				WORK_MESSAGE.ENGINEERING_STACK_TITLE,
				WORK_MESSAGE.DESIGN_PALETTE_TITLE,
			]),
		);
	});

	it("leaves the stage out of the at-a-glance panel", (): void => {
		expect(captures(heroMarkup(concept), TERM_TEXT)).toEqual([
			WORK_MESSAGE.GLANCE_INDUSTRY,
			WORK_MESSAGE.GLANCE_CONTEXT,
			WORK_MESSAGE.GLANCE_CAPABILITIES,
			WORK_MESSAGE.GLANCE_TECHNOLOGIES,
			WORK_MESSAGE.GLANCE_YEAR,
		]);
	});

	it.each([...CASE_STUDY_STATUSES])(
		"renders a %s study without any status label",
		(status: TCaseStudyStatus): void => {
			const study = withStatus(status);
			expect(heroMarkup(study)).toBe(heroMarkup(concept));
			expect(storyMarkup(study)).toBe(storyMarkup(concept));
			expect(showsStatusLabel(heroMarkup(study))).toBe(false);
			expect(showsStatusLabel(storyMarkup(study))).toBe(false);
		},
	);
});
