import { industries } from "@/content/industries";
import { services } from "@/content/services";
import { absoluteUrl, site } from "@/content/site";
import {
	ABOUT_MESSAGE,
	FOOTER_MESSAGE,
	HOME_MESSAGE,
	SEO_MESSAGE,
} from "@/messages";
import { ROUTE } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import type { TMarkdownDocument } from "./document";
import { blocks, bulletList, heading, link } from "./format";
import {
	industryEntry,
	ITEM_LEVEL,
	processSection,
	SECTION_LEVEL,
	serviceEntry,
	technologySection,
	titledSection,
} from "./sections";

const SPACE = " ";

const sentence = (parts: readonly string[]): string => A.join(parts, SPACE);

const exploreLinks = (): string =>
	bulletList([
		link(FOOTER_MESSAGE.WORK, absoluteUrl(ROUTE.WORK)),
		link(FOOTER_MESSAGE.ARTICLES, absoluteUrl(ROUTE.ARTICLES)),
		link(FOOTER_MESSAGE.ABOUT, absoluteUrl(ROUTE.ABOUT)),
		link(FOOTER_MESSAGE.CONTACT, absoluteUrl(ROUTE.CONTACT)),
	]);

export const homeMarkdown = (): TMarkdownDocument => ({
	path: ROUTE.HOME,
	title: site.name,
	summary: site.description,
	lead: [
		sentence([
			HOME_MESSAGE.HERO_TITLE_FIRST,
			HOME_MESSAGE.HERO_TITLE_SECOND,
			HOME_MESSAGE.HERO_TITLE_HIGHLIGHT,
		]),
		HOME_MESSAGE.HERO_DESCRIPTION,
		HOME_MESSAGE.HERO_CAPTION,
	],
	facts: [],
	body: blocks([
		heading(SECTION_LEVEL, SEO_MESSAGE.MARKDOWN.HEADING_SERVICES),
		HOME_MESSAGE.SERVICES_DESCRIPTION,
		bulletList(A.map(services, serviceEntry)),
		heading(SECTION_LEVEL, SEO_MESSAGE.MARKDOWN.HEADING_INDUSTRIES),
		HOME_MESSAGE.INDUSTRIES_DESCRIPTION,
		bulletList(A.map(industries, industryEntry)),
		processSection(
			SEO_MESSAGE.MARKDOWN.HEADING_PROCESS,
			HOME_MESSAGE.PROCESS_DESCRIPTION,
		),
		heading(SECTION_LEVEL, SEO_MESSAGE.MARKDOWN.HEADING_EXPLORE),
		exploreLinks(),
	]),
});

const relationshipSection = (): string =>
	blocks([
		heading(SECTION_LEVEL, ABOUT_MESSAGE.RELATIONSHIP_TITLE),
		ABOUT_MESSAGE.RELATIONSHIP_DESCRIPTION,
		heading(ITEM_LEVEL, ABOUT_MESSAGE.EXPECTATIONS_TITLE),
		bulletList(ABOUT_MESSAGE.EXPECTATIONS),
	]);

export const aboutMarkdown = (): TMarkdownDocument => ({
	path: ROUTE.ABOUT,
	title: ABOUT_MESSAGE.META_TITLE,
	summary: ABOUT_MESSAGE.META_DESCRIPTION,
	lead: [
		sentence([
			ABOUT_MESSAGE.HERO_TITLE_FIRST,
			ABOUT_MESSAGE.HERO_TITLE_SECOND,
		]),
		ABOUT_MESSAGE.HERO_DESCRIPTION,
	],
	facts: [],
	body: blocks([
		heading(SECTION_LEVEL, ABOUT_MESSAGE.PERSPECTIVE_TITLE),
		...ABOUT_MESSAGE.PERSPECTIVE_PARAGRAPHS,
		titledSection(ABOUT_MESSAGE.VALUES_TITLE, ABOUT_MESSAGE.VALUES),
		processSection(
			ABOUT_MESSAGE.PROCESS_TITLE,
			ABOUT_MESSAGE.PROCESS_DESCRIPTION,
		),
		relationshipSection(),
		technologySection(),
	]),
});
