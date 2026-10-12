import { nameInSentence } from "@/components/company-page/name-in-sentence";
import type { TIndustry } from "@/content/types";
import { INDUSTRY_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";

const CONTACT_INDUSTRY_QUERY = "?industry=";

export const industryTitle = (industry: TIndustry): string =>
	`${industry.name} ${INDUSTRY_MESSAGE.SOLUTIONS_SUFFIX}`;

export const industryEyebrow = (industry: TIndustry): string =>
	`${INDUSTRY_MESSAGE.SOLUTIONS_FOR} ${nameInSentence(industry.name)}`;

export const industryPanelDescription = (industry: TIndustry): string =>
	`${INDUSTRY_MESSAGE.PANEL_DESCRIPTION} ${nameInSentence(industry.name)}.`;

export const industryCtaTitle = (industry: TIndustry): string =>
	`${INDUSTRY_MESSAGE.DETAIL_CTA_LEAD} ${nameInSentence(industry.name)} ${INDUSTRY_MESSAGE.DETAIL_CTA_TAIL}`;

export const industryContactHref = (industry: TIndustry): string =>
	`${ROUTE.CONTACT}${CONTACT_INDUSTRY_QUERY}${industry.slug}`;
