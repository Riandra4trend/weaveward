import { industries } from "@/content/industries";
import type {
	TCaseStudy,
	TIndustry,
	TService,
	TTechGroup,
} from "@/content/types";
import { SEO_MESSAGE } from "@/messages";
import { servicePath } from "@/shared/routes";
import { A, pipe } from "@mobily/ts-belt";
import type { TMarkdownDocument } from "./document";
import { blocks, bulletList, commaList, heading, labelled, strong } from "./format";
import {
	faqSection,
	relatedWorkSection,
	SECTION_LEVEL,
	titledSection,
} from "./sections";

export const RELATED_STUDY_LIMIT = 3;

const stackSection = (stack: readonly TTechGroup[]): string =>
	blocks([
		heading(SECTION_LEVEL, SEO_MESSAGE.MARKDOWN.HEADING_STACK),
		bulletList(
			A.map(
				stack,
				(group: TTechGroup): string =>
					labelled(strong(group.group), commaList(group.items)),
			),
		),
	]);

const serviceIndustryNames = (service: TService): string =>
	commaList(
		A.map(
			A.filter(industries, (industry: TIndustry): boolean =>
				A.includes(service.industries, industry.slug),
			),
			(industry: TIndustry): string => industry.name,
		),
	);

export const serviceStudies = (
	service: TService,
	studies: readonly TCaseStudy[],
): readonly TCaseStudy[] =>
	pipe(
		studies,
		A.filter((study: TCaseStudy): boolean =>
			A.includes(study.services, service.slug),
		),
		A.take(RELATED_STUDY_LIMIT),
	);

export const serviceMarkdown = (
	service: TService,
	studies: readonly TCaseStudy[],
): TMarkdownDocument => ({
	path: servicePath(service.slug),
	title: service.name,
	summary: service.summary,
	lead: [service.headline, service.intro],
	facts: [
		{
			label: SEO_MESSAGE.MARKDOWN.FACT_INDUSTRIES,
			value: serviceIndustryNames(service),
		},
	],
	body: blocks([
		titledSection(SEO_MESSAGE.MARKDOWN.HEADING_PROBLEMS, service.problems),
		titledSection(
			SEO_MESSAGE.MARKDOWN.HEADING_DELIVERABLES,
			service.deliverables,
		),
		stackSection(service.stack),
		relatedWorkSection(serviceStudies(service, studies)),
		faqSection(service.faqs),
	]),
});
