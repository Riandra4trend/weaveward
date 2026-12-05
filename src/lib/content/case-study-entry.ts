import "server-only";

import { site } from "@/content/site";
import {
	CASE_STUDY_STATUS,
	CASE_STUDY_STATUSES,
	INDUSTRY_SLUGS,
	SERVICE_SLUGS,
	type TCaseStudyStatus,
	type TIndustrySlug,
	type TServiceSlug,
} from "@/content/types";
import { toCaseStudySections } from "@/lib/case-study/sections";
import type { TCaseStudyDetail } from "@/lib/case-study/types";
import { renderMarkdownDocument } from "@/lib/markdown/render";
import { A, G, O } from "@mobily/ts-belt";
import { galleryImages, galleryLayout, studyResults } from "./case-study-media";
import { DEFAULT_CASE_STUDY_ORDER, DEFAULT_CASE_STUDY_YEAR } from "./constants";
import { designPalette } from "./design-palette";
import { discoveryLinks } from "./discovery-links";
import { optionalText, strings, text } from "./fields";
import { httpsUrl } from "./https-url";
import { documentSlug, existingAsset, type TContentDocument } from "./manifest";
import { pageDesigns } from "./page-designs";
import { portfolioGroup } from "./portfolio-group";
import { stackLayers } from "./stack-layers";

const industrySlug = (value: unknown): TIndustrySlug | undefined =>
	O.toUndefined(
		A.find(
			INDUSTRY_SLUGS,
			(slug: TIndustrySlug): boolean => slug === text(value),
		),
	);

const serviceSlugs = (value: unknown): TServiceSlug[] => [
	...A.filterMap(strings(value), (slug: string): TServiceSlug | undefined =>
		O.toUndefined(
			A.find(SERVICE_SLUGS, (known: TServiceSlug): boolean => known === slug),
		),
	),
];

const caseStudyStatus = (value: unknown): TCaseStudyStatus =>
	O.getWithDefault(
		A.find(
			CASE_STUDY_STATUSES,
			(status: TCaseStudyStatus): boolean => status === text(value),
		),
		CASE_STUDY_STATUS.RESEARCH,
	);

const numberOr = (value: unknown, fallback: number): number =>
	G.isNumber(value) ? value : fallback;

export const toCaseStudy = async (
	document: TContentDocument,
): Promise<TCaseStudyDetail> => {
	const data = document.data;
	const rendered = await renderMarkdownDocument(document.content, {
		siteUrl: site.url,
	});
	return {
		slug: documentSlug(document),
		title: text(data.title),
		project: text(data.project, text(data.title)),
		summary: text(data.summary),
		client: text(data.client),
		industry: text(data.industry),
		industrySlug: industrySlug(data.industrySlug),
		services: serviceSlugs(data.services),
		year: numberOr(data.year, DEFAULT_CASE_STUDY_YEAR),
		status: caseStudyStatus(data.status),
		stack: strings(data.stack),
		stackLayers: stackLayers(data.stackLayers),
		designPalette: designPalette(data.designPalette),
		cover: existingAsset(data.cover),
		coverAlt: optionalText(data.coverAlt),
		coverCaption: optionalText(data.coverCaption),
		sharingImage: existingAsset(data.sharingImage),
		liveUrl: httpsUrl(data.liveUrl),
		sourceUrl: httpsUrl(data.sourceUrl),
		pageDesigns: pageDesigns(data.pageDesigns),
		discovery: discoveryLinks(data.discovery),
		portfolioGroup: portfolioGroup(data.portfolioGroup),
		gallery: galleryImages(data.gallery),
		results: studyResults(data.results),
		featured: data.featured === true,
		order: numberOr(data.order, DEFAULT_CASE_STUDY_ORDER),
		html: rendered.html,
		toc: rendered.toc,
		sections: toCaseStudySections(rendered.tree),
		galleryIntro: optionalText(data.galleryIntro),
		galleryLayout: galleryLayout(data.galleryLayout),
	};
};
