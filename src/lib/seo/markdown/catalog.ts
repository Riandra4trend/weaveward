import { industries } from "@/content/industries";
import { services } from "@/content/services";
import type { TCaseStudy } from "@/content/types";
import {
	INDUSTRY_MESSAGE,
	SEO_MESSAGE,
	SERVICE_MESSAGE,
	WORK_MESSAGE,
} from "@/messages";
import { ROUTE } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import type { TMarkdownDocument } from "./document";
import { blocks, bulletList, heading, inline, strong } from "./format";
import {
	industryEntry,
	processSection,
	SECTION_LEVEL,
	serviceEntry,
	studyEntry,
} from "./sections";

const SPACE = " ";

export const servicesIndexMarkdown = (): TMarkdownDocument => ({
	path: ROUTE.SERVICES,
	title: SERVICE_MESSAGE.TITLE,
	summary: SERVICE_MESSAGE.DESCRIPTION,
	lead: [inline(SERVICE_MESSAGE.HERO_TITLE), SERVICE_MESSAGE.HERO_DESCRIPTION],
	facts: [],
	body: blocks([
		heading(SECTION_LEVEL, SEO_MESSAGE.MARKDOWN.HEADING_SERVICES),
		bulletList(A.map(services, serviceEntry)),
		processSection(
			SEO_MESSAGE.MARKDOWN.HEADING_PROCESS,
			SERVICE_MESSAGE.PROCESS_DESCRIPTION,
		),
	]),
});

export const industriesIndexMarkdown = (): TMarkdownDocument => ({
	path: ROUTE.INDUSTRIES,
	title: INDUSTRY_MESSAGE.TITLE,
	summary: INDUSTRY_MESSAGE.DESCRIPTION,
	lead: [
		inline(INDUSTRY_MESSAGE.HERO_TITLE),
		INDUSTRY_MESSAGE.HERO_DESCRIPTION,
	],
	facts: [],
	body: blocks([
		heading(SECTION_LEVEL, SEO_MESSAGE.MARKDOWN.HEADING_INDUSTRIES),
		INDUSTRY_MESSAGE.CATALOG_DESCRIPTION,
		bulletList(A.map(industries, industryEntry)),
	]),
});

export const workIndexMarkdown = (
	studies: readonly TCaseStudy[],
): TMarkdownDocument => ({
	path: ROUTE.WORK,
	title: WORK_MESSAGE.META_TITLE,
	summary: WORK_MESSAGE.META_DESCRIPTION,
	lead: [WORK_MESSAGE.INDEX_INTRO],
	facts: [],
	body: blocks([
		heading(SECTION_LEVEL, SEO_MESSAGE.MARKDOWN.HEADING_PROJECTS),
		bulletList(A.map(studies, studyEntry)),
		`${strong(WORK_MESSAGE.DISCLOSURE_TITLE)}${SPACE}${WORK_MESSAGE.DISCLOSURE_BODY}`,
	]),
});
