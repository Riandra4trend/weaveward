import { SERVICE_BY_SLUG } from "@/content/services";
import { absoluteUrl } from "@/content/site";
import type {
	TCaseStudy,
	TIndustry,
	TIndustrySolution,
} from "@/content/types";
import { INDUSTRY_MESSAGE, SEO_MESSAGE } from "@/messages";
import { industryPath, servicePath } from "@/shared/routes";
import { A, pipe } from "@mobily/ts-belt";
import type { TMarkdownDocument } from "./document";
import { blocks, bulletList, heading, labelled, link } from "./format";
import {
	ITEM_LEVEL,
	relatedWorkSection,
	SECTION_LEVEL,
	serviceNames,
	titledSection,
} from "./sections";
import { RELATED_STUDY_LIMIT } from "./service";

const SPACE = " ";

export const industryTitle = (industry: TIndustry): string =>
	`${industry.name}${SPACE}${INDUSTRY_MESSAGE.SOLUTIONS_SUFFIX}`;

const solutionBlock = (solution: TIndustrySolution): string => {
	const service = SERVICE_BY_SLUG[solution.service];
	return blocks([
		heading(ITEM_LEVEL, solution.title),
		solution.body,
		labelled(
			SEO_MESSAGE.MARKDOWN.SOLUTION_SERVICE,
			link(service.name, absoluteUrl(servicePath(service.slug))),
		),
	]);
};

const firstConversationSection = (): string =>
	blocks([
		heading(SECTION_LEVEL, INDUSTRY_MESSAGE.CONVERSATION_CARD_TITLE),
		INDUSTRY_MESSAGE.CONVERSATION_DESCRIPTION,
		bulletList([
			INDUSTRY_MESSAGE.CONVERSATION_DIFFICULT,
			INDUSTRY_MESSAGE.CONVERSATION_PEOPLE,
			INDUSTRY_MESSAGE.CONVERSATION_SYSTEMS,
			INDUSTRY_MESSAGE.CONVERSATION_IMPROVEMENT,
		]),
	]);

export const industryStudies = (
	industry: TIndustry,
	studies: readonly TCaseStudy[],
): readonly TCaseStudy[] =>
	pipe(
		studies,
		A.filter(
			(study: TCaseStudy): boolean => study.industrySlug === industry.slug,
		),
		A.take(RELATED_STUDY_LIMIT),
	);

export const industryMarkdown = (
	industry: TIndustry,
	studies: readonly TCaseStudy[],
): TMarkdownDocument => ({
	path: industryPath(industry.slug),
	title: industryTitle(industry),
	summary: industry.summary,
	lead: [industry.headline, industry.intro],
	facts: [
		{
			label: SEO_MESSAGE.MARKDOWN.FACT_SERVICES,
			value: serviceNames(industry.services),
		},
	],
	body: blocks([
		titledSection(SEO_MESSAGE.MARKDOWN.HEADING_CHALLENGES, industry.problems),
		heading(SECTION_LEVEL, SEO_MESSAGE.MARKDOWN.HEADING_SOLUTIONS),
		...A.map(industry.solutions, solutionBlock),
		relatedWorkSection(industryStudies(industry, studies)),
		firstConversationSection(),
	]),
});
