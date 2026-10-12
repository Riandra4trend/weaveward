import { A } from "@mobily/ts-belt";
import {
	INDUSTRY_SLUG,
	INDUSTRY_SLUGS,
	type TIndustry,
	type TIndustrySlug,
} from "@/content/types";
import { eventsIndustry } from "./events";
import { foodBeverageIndustry } from "./food-beverage";
import { healthcareIndustry } from "./healthcare";
import { insuranceIndustry } from "./insurance";
import { logisticsIndustry } from "./logistics";
import { manufacturingIndustry } from "./manufacturing";
import { retailIndustry } from "./retail";

export const INDUSTRY_BY_SLUG: Readonly<Record<TIndustrySlug, TIndustry>> = {
	[INDUSTRY_SLUG.RETAIL]: retailIndustry,
	[INDUSTRY_SLUG.LOGISTICS]: logisticsIndustry,
	[INDUSTRY_SLUG.INSURANCE]: insuranceIndustry,
	[INDUSTRY_SLUG.MANUFACTURING]: manufacturingIndustry,
	[INDUSTRY_SLUG.HEALTHCARE]: healthcareIndustry,
	[INDUSTRY_SLUG.FOOD_BEVERAGE]: foodBeverageIndustry,
	[INDUSTRY_SLUG.EVENTS]: eventsIndustry,
};

export const industries: readonly TIndustry[] = A.map(
	INDUSTRY_SLUGS,
	(slug: TIndustrySlug): TIndustry => INDUSTRY_BY_SLUG[slug],
);

export const isIndustrySlug = (slug: string): slug is TIndustrySlug =>
	A.includes(INDUSTRY_SLUGS, slug);

export const getIndustry = (slug: string): TIndustry | undefined =>
	isIndustrySlug(slug) ? INDUSTRY_BY_SLUG[slug] : undefined;
