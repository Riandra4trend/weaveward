import { prerenderedConceptStudy } from "@/lib/case-study/concept-study.fixture";
import type { TCaseStudyDetail } from "@/lib/case-study/types";
import { WORK_MESSAGE } from "@/messages";
import { EXTERNAL_REL, EXTERNAL_TARGET } from "@/shared/external-link";
import { captures } from "@/test/markup";
import { A, S } from "@mobily/ts-belt";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it } from "vitest";
import { StudyHero } from "./study-hero";
import { StudyStory } from "./study-story";

const LEVEL_TWO_TEXT = /<h2[^>]*>([^<]+)<\/h2>/g;

const LINK_TEXT = /<a [^>]*>([^<]+)</g;

const IMAGE_TAG = /<img /g;

const NOSCRIPT = "<noscript>";

let concept: TCaseStudyDetail;

beforeAll(async (): Promise<void> => {
	concept = await prerenderedConceptStudy();
});

const heroMarkup = (study: TCaseStudyDetail): string =>
	renderToStaticMarkup(createElement(StudyHero, { study }));

const storyMarkup = (study: TCaseStudyDetail): string =>
	renderToStaticMarkup(createElement(StudyStory, { study }));

const linkTexts = (markup: string): readonly string[] =>
	A.map(captures(markup, LINK_TEXT), S.trim);

describe("the live demo links in the study hero", (): void => {
	it("opens the demo and the source in a new tab without a second View larger link", (): void => {
		const hero = heroMarkup(concept);
		expect(hero).toContain(
			`<a href="${concept.liveUrl}" target="${EXTERNAL_TARGET}" rel="${EXTERNAL_REL}" class="button button-primary">${WORK_MESSAGE.OPEN_LIVE_DEMO}`,
		);
		expect(hero).toContain(`href="${concept.sourceUrl}"`);
		const texts = linkTexts(hero);
		expect(texts).toContain(WORK_MESSAGE.VIEW_SOURCE);
		expect(
			A.filter(
				texts,
				(text: string): boolean => text === WORK_MESSAGE.VIEW_LARGER,
			),
		).toHaveLength(0);
	});

	it("leaves the links out when the study has no demo or source", (): void => {
		const hero = heroMarkup({
			...concept,
			liveUrl: undefined,
			sourceUrl: undefined,
		});
		expect(hero).not.toContain(WORK_MESSAGE.OPEN_LIVE_DEMO);
		expect(hero).not.toContain(WORK_MESSAGE.VIEW_SOURCE);
	});
});

describe("the page designs and discovery sections", (): void => {
	it("places both sections after the story with their own headings", (): void => {
		expect(captures(storyMarkup(concept), LEVEL_TWO_TEXT)).toEqual(
			expect.arrayContaining([
				WORK_MESSAGE.PAGE_DESIGNS_TITLE,
				WORK_MESSAGE.DISCOVERY_TITLE,
			]),
		);
	});

	it("requests only the visible capture and frames it in a focusable viewport", (): void => {
		const story = storyMarkup(concept);
		const [viewer] = S.split(story, NOSCRIPT);
		const designs = concept.pageDesigns ?? [];
		expect(A.length(captures(viewer, IMAGE_TAG))).toBe(1);
		expect(viewer).toContain(
			`aria-label="${WORK_MESSAGE.PAGE_DESIGN_VIEWPORT_LABEL(designs[0].page, WORK_MESSAGE.DEVICE_LAPTOP)}" tabindex="0"`,
		);
		expect(viewer).toContain(`width="${designs[0].laptop.width}"`);
		expect(viewer).toContain('loading="lazy"');
		expect(viewer).toContain(`href="${concept.liveUrl}"`);
		expect(viewer).toContain(WORK_MESSAGE.OPEN_PAGE_LIVE);
		A.forEach(
			[
				WORK_MESSAGE.DEVICE_LAPTOP,
				WORK_MESSAGE.DEVICE_TABLET,
				WORK_MESSAGE.DEVICE_MOBILE,
			],
			(label: string): void => {
				expect(viewer).toContain(`>${label}</button>`);
			},
		);
	});

	it("summarises the structured data and links the live discovery files", (): void => {
		const story = storyMarkup(concept);
		expect(story).toContain(WORK_MESSAGE.DISCOVERY_DATA_TITLE_ALL);
		expect(story).toContain(WORK_MESSAGE.DISCOVERY_DATA_BODY(2, 2));
		A.forEach(
			["WebSite", "Organization", "WebPage", "BreadcrumbList"],
			(type: string): void => {
				expect(story).toContain(`>${type}</li>`);
			},
		);
		expect(story).toContain(WORK_MESSAGE.DISCOVERY_GEO_TITLE);
		expect(story).toContain(`href="${concept.discovery?.llmsTxt}"`);
		expect(story).not.toContain(`>${WORK_MESSAGE.DISCOVERY_ROBOTS} `);
	});

	it("hides both sections for a study without designs or discovery links", (): void => {
		const story = storyMarkup({
			...concept,
			pageDesigns: undefined,
			discovery: undefined,
		});
		expect(story).not.toContain(WORK_MESSAGE.PAGE_DESIGNS_TITLE);
		expect(story).not.toContain(WORK_MESSAGE.DISCOVERY_TITLE);
	});
});
