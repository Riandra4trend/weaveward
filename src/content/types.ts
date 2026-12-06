import { D } from "@mobily/ts-belt";
import type {
	TCaseStudyShowcase,
	TDesignSwatch,
	TStackLayers,
} from "./case-study-types";

export const SERVICE_SLUG = {
	WEB_APPS: "web-apps",
	WEBSITE_DEVELOPMENT: "website-development",
	MOBILE_APPS: "mobile-apps",
	BUSINESS_SYSTEMS: "business-systems",
	AI_SOLUTIONS: "ai-solutions",
	DATA_ANALYTICS_DASHBOARDS: "data-analytics-dashboards",
	COMPUTER_VISION: "computer-vision",
	IT_CONSULTING: "it-consulting",
	DEDICATED_DEVELOPMENT_TEAM: "dedicated-development-team",
} as const;

export type TServiceSlug = (typeof SERVICE_SLUG)[keyof typeof SERVICE_SLUG];

export const SERVICE_SLUGS = [
	SERVICE_SLUG.WEB_APPS,
	SERVICE_SLUG.WEBSITE_DEVELOPMENT,
	SERVICE_SLUG.MOBILE_APPS,
	SERVICE_SLUG.BUSINESS_SYSTEMS,
	SERVICE_SLUG.AI_SOLUTIONS,
	SERVICE_SLUG.DATA_ANALYTICS_DASHBOARDS,
	SERVICE_SLUG.COMPUTER_VISION,
	SERVICE_SLUG.IT_CONSULTING,
	SERVICE_SLUG.DEDICATED_DEVELOPMENT_TEAM,
] as const;

export const INDUSTRY_SLUG = {
	RETAIL: "retail",
	LOGISTICS: "logistics",
	INSURANCE: "insurance",
	MANUFACTURING: "manufacturing",
	HEALTHCARE: "healthcare",
	FOOD_BEVERAGE: "food-beverage",
	EVENTS: "events",
} as const;

export type TIndustrySlug = (typeof INDUSTRY_SLUG)[keyof typeof INDUSTRY_SLUG];

export const INDUSTRY_SLUGS = [
	INDUSTRY_SLUG.RETAIL,
	INDUSTRY_SLUG.LOGISTICS,
	INDUSTRY_SLUG.INSURANCE,
	INDUSTRY_SLUG.MANUFACTURING,
	INDUSTRY_SLUG.HEALTHCARE,
	INDUSTRY_SLUG.FOOD_BEVERAGE,
	INDUSTRY_SLUG.EVENTS,
] as const;

export const ICON_NAME = {
	WEB: "web",
	DEVICES: "devices",
	MOBILE: "mobile",
	SYSTEMS: "systems",
	AI: "ai",
	DASHBOARD: "dashboard",
	VISION: "vision",
	CONSULTING: "consulting",
	TEAM: "team",
	RETAIL: "retail",
	LOGISTICS: "logistics",
	INSURANCE: "insurance",
	MANUFACTURING: "manufacturing",
	HEALTHCARE: "healthcare",
	FOOD: "food",
	EVENTS: "events",
	CHAT: "chat",
	MAIL: "mail",
	CLOCK: "clock",
	IOT: "iot",
} as const;

export type TIconName = (typeof ICON_NAME)[keyof typeof ICON_NAME];

export const CASE_STUDY_STATUS = {
	PRODUCTION: "Production",
	PILOT: "Pilot",
	PROTOTYPE: "Prototype",
	RESEARCH: "Research",
	CONCEPT: "Concept",
} as const;

export type TCaseStudyStatus =
	(typeof CASE_STUDY_STATUS)[keyof typeof CASE_STUDY_STATUS];

export const CASE_STUDY_STATUSES: readonly TCaseStudyStatus[] =
	D.values(CASE_STUDY_STATUS);

export type TTitledText = { title: string; body: string };

export type TFaq = { question: string; answer: string };

export type TTechGroup = { group: string; items: string[] };

export type TService = {
	slug: TServiceSlug;
	name: string;
	headline: string;
	summary: string;
	intro: string;
	problems: TTitledText[];
	deliverables: TTitledText[];
	stack: TTechGroup[];
	faqs: TFaq[];
	industries: TIndustrySlug[];
	icon: TIconName;
};

export type TIndustrySolution = TTitledText & { service: TServiceSlug };

export type TIndustry = {
	slug: TIndustrySlug;
	name: string;
	headline: string;
	summary: string;
	intro: string;
	problems: TTitledText[];
	solutions: TIndustrySolution[];
	services: TServiceSlug[];
	articleTags: string[];
	icon: TIconName;
};

export type TProcessStep = {
	title: string;
	body: string;
	outcome: string;
};

export type TGalleryImage = { src: string; alt: string; caption?: string };

export type TResult = { value: string; label: string };

export type TTocItem = { id: string; text: string };

export type TCaseStudy = TCaseStudyShowcase & {
	slug: string;
	title: string;
	project: string;
	summary: string;
	client: string;
	industry: string;
	industrySlug?: TIndustrySlug;
	services: TServiceSlug[];
	year: number;
	status: TCaseStudyStatus;
	stack: string[];
	stackLayers?: TStackLayers;
	designPalette?: TDesignSwatch[];
	cover?: string;
	coverAlt?: string;
	coverCaption?: string;
	sharingImage?: string;
	gallery: TGalleryImage[];
	results: TResult[];
	featured: boolean;
	order: number;
	html: string;
	toc: TTocItem[];
};

export type TArticleSummary = {
	slug: string;
	title: string;
	excerpt: string;
	category: string;
	categorySlug: string;
	tags: string[];
	service: string;
	date: string;
	updated: string;
	thumbnail?: string;
	thumbnailAlt?: string;
	metaTitle?: string;
	metaDescription?: string;
};

export type TArticle = TArticleSummary & {
	readingMinutes: number;
	html: string;
	toc: TTocItem[];
	faq?: TFaq[];
	wordCount?: number;
};

export type TArticleCategory = {
	slug: string;
	name: string;
	intro: string;
	articles: readonly TArticle[];
};
