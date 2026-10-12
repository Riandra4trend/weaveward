import { processSteps } from "@/content/process";
import { SERVICE_BY_SLUG } from "@/content/services";
import { absoluteUrl } from "@/content/site";
import {
	TECH_GROUPS,
	TECH_ITEMS,
	type TTechItem,
	type TTechStackGroup,
} from "@/content/tech-stack";
import type {
	TCaseStudy,
	TFaq,
	TIndustry,
	TProcessStep,
	TService,
	TServiceSlug,
	TTitledText,
} from "@/content/types";
import { SEO_MESSAGE, TECH_MESSAGE } from "@/messages";
import { industryPath, servicePath, workPath } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import {
	blocks,
	bulletList,
	commaList,
	heading,
	labelled,
	linkWithNote,
	orderedList,
	strong,
} from "./format";

export const SECTION_LEVEL = 2;
export const ITEM_LEVEL = 3;

const EMPTY = "";
const SPACE = " ";

export const titledSection = (
	title: string,
	items: readonly TTitledText[],
): string =>
	blocks([
		heading(SECTION_LEVEL, title),
		...A.flat(
			A.map(
				items,
				(item: TTitledText): readonly string[] => [
					heading(ITEM_LEVEL, item.title),
					item.body,
				],
			),
		),
	]);

export const faqSection = (faqs: readonly TFaq[]): string =>
	A.isEmpty(faqs)
		? EMPTY
		: titledSection(
				SEO_MESSAGE.MARKDOWN.HEADING_FAQ,
				A.map(
					faqs,
					(faq: TFaq): TTitledText => ({
						title: faq.question,
						body: faq.answer,
					}),
				),
			);

export const studyEntry = (study: TCaseStudy): string =>
	linkWithNote(
		study.project,
		absoluteUrl(workPath(study.slug)),
		SEO_MESSAGE.MARKDOWN.STUDY_NOTE(study.status, study.year, study.summary),
	);

export const relatedWorkSection = (studies: readonly TCaseStudy[]): string =>
	A.isEmpty(studies)
		? EMPTY
		: blocks([
				heading(SECTION_LEVEL, SEO_MESSAGE.MARKDOWN.HEADING_RELATED_WORK),
				bulletList(A.map(studies, studyEntry)),
			]);

export const serviceEntry = (service: TService): string =>
	linkWithNote(
		service.name,
		absoluteUrl(servicePath(service.slug)),
		service.summary,
	);

export const industryEntry = (industry: TIndustry): string =>
	linkWithNote(
		industry.name,
		absoluteUrl(industryPath(industry.slug)),
		industry.summary,
	);

export const serviceNames = (slugs: readonly TServiceSlug[]): string =>
	commaList(
		A.map(slugs, (slug: TServiceSlug): string => SERVICE_BY_SLUG[slug].name),
	);

const processStep = (step: TProcessStep): string =>
	`${labelled(strong(step.title), step.body)}${SPACE}${labelled(
		SEO_MESSAGE.MARKDOWN.PROCESS_OUTCOME,
		step.outcome,
	)}`;

export const processSection = (title: string, description: string): string =>
	blocks([
		heading(SECTION_LEVEL, title),
		description,
		orderedList(A.map(processSteps, processStep)),
	]);

export const technologyNames = (): string =>
	commaList(A.map(TECH_ITEMS, (item: TTechItem): string => item.name));

export const technologySection = (): string =>
	blocks([
		heading(SECTION_LEVEL, TECH_MESSAGE.TITLE),
		TECH_MESSAGE.DESCRIPTION,
		bulletList(
			A.map(
				TECH_GROUPS,
				(group: TTechStackGroup): string =>
					labelled(
						strong(group.label),
						commaList(
							A.map(group.items, (item: TTechItem): string => item.name),
						),
					),
			),
		),
		TECH_MESSAGE.EVIDENCE_NOTE,
	]);
