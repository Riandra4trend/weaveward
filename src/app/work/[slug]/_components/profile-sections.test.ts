import { prerenderedConceptStudy } from "@/lib/case-study/concept-study.fixture";
import { sectionOf } from "@/lib/case-study/sections.fixture";
import {
	CASE_STUDY_SECTION_KIND,
	type TCaseStudyDetail,
} from "@/lib/case-study/types";
import { WORK_MESSAGE } from "@/messages";
import { captures } from "@/test/markup";
import { A, S } from "@mobily/ts-belt";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it } from "vitest";
import { DesignSection } from "./design-section";
import { EngineeringSection } from "./engineering-section";

const HEADING_TEXT = /<h3[^>]*>([^<]+)<\/h3>/g;
const TERM_TEXT = /<dt[^>]*>([^<]+)<\/dt>/g;
const CODE_TEXT = /<code[^>]*>([^<]+)<\/code>/g;
const ORDERED_LIST = /<ol[^>]*>([\s\S]*?)<\/ol>/g;
const LIST_ITEM_TAG = /(<li[\s>])/g;
const SWATCH_COLOUR_TAG = /(<span[^>]*background-color:[^>]*>)/g;
const PALETTE_TITLE_ID = /<h3 id="([^"]+)"/g;
const PALETTE_LIST_LABEL = /<ul[^>]*aria-labelledby="([^"]+)"/g;
const HIDDEN = 'aria-hidden="true"';

const orderedList = (markup: string): string =>
	A.join(captures(markup, ORDERED_LIST), "");

let study: TCaseStudyDetail;

beforeAll(async (): Promise<void> => {
	study = await prerenderedConceptStudy();
});

const engineeringMarkup = (): string =>
	renderToStaticMarkup(
		createElement(EngineeringSection, {
			section: sectionOf(study.sections, CASE_STUDY_SECTION_KIND.ENGINEERING),
			layers: study.stackLayers,
		}),
	);

const designMarkup = (): string =>
	renderToStaticMarkup(
		createElement(DesignSection, {
			section: sectionOf(study.sections, CASE_STUDY_SECTION_KIND.DESIGN),
			palette: study.designPalette,
		}),
	);

describe("engineering insights section", (): void => {
	it("titles the layer panel and numbers the insights in an ordered list", (): void => {
		const markup = engineeringMarkup();
		expect(captures(markup, HEADING_TEXT)).toEqual([
			WORK_MESSAGE.ENGINEERING_STACK_TITLE,
			"Rules before models",
			"One source of truth",
			"Replaceable scoring",
		]);
		expect(captures(markup, TERM_TEXT)).toEqual([
			"Frontend",
			"Backend",
			"Data",
			"AI",
		]);
		expect(markup).toContain(">TypeScript</li>");
		expect(markup).not.toContain("Flutter");
		expect(A.length(captures(orderedList(markup), LIST_ITEM_TAG))).toBe(3);
		expect(markup).toContain("Each decision maps to one module boundary");
	});

	it("hides the layer panel without layers and keeps the insights", (): void => {
		const withoutLayers = renderToStaticMarkup(
			createElement(EngineeringSection, {
				section: sectionOf(study.sections, CASE_STUDY_SECTION_KIND.ENGINEERING),
			}),
		);
		expect(withoutLayers).not.toContain("<dl");
		expect(withoutLayers).toContain(">Rules before models</h3>");
	});
});

describe("design system section", (): void => {
	it("names every swatch in text and keeps the colour itself decorative", (): void => {
		const markup = designMarkup();
		const colours = captures(markup, SWATCH_COLOUR_TAG);
		expect(captures(markup, CODE_TEXT)).toEqual([
			"#1c1917",
			"#f59e0b",
			"#fafaf9",
		]);
		expect(markup).toContain(">Basalt</span>");
		expect(markup).toContain(">Text and icons</span>");
		expect(markup).not.toContain("Dropped swatch");
		expect(A.length(colours)).toBe(3);
		expect(
			A.every(colours, (tag: string): boolean => S.includes(tag, HIDDEN)),
		).toBe(true);
		expect(captures(markup, PALETTE_LIST_LABEL)).toEqual(
			captures(markup, PALETTE_TITLE_ID),
		);
	});

	it("renders the palette title and the design items as headed cards", (): void => {
		expect(captures(designMarkup(), HEADING_TEXT)).toEqual([
			WORK_MESSAGE.DESIGN_PALETTE_TITLE,
			"Colour",
			"Typography",
			"Components",
			"Accessibility",
		]);
		const withoutPalette = renderToStaticMarkup(
			createElement(DesignSection, {
				section: sectionOf(study.sections, CASE_STUDY_SECTION_KIND.DESIGN),
			}),
		);
		expect(withoutPalette).not.toContain(WORK_MESSAGE.DESIGN_PALETTE_TITLE);
		expect(withoutPalette).toContain(">Accessibility</h3>");
	});
});
