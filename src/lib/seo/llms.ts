import { industries } from "@/content/industries";
import { services } from "@/content/services";
import {
	absoluteUrl,
	CONTACT_CHANNELS,
	site,
	type TContactChannelInfo,
} from "@/content/site";
import type {
	TArticleSummary,
	TCaseStudy,
	TIndustry,
	TService,
} from "@/content/types";
import {
	ABOUT_MESSAGE,
	APP_MESSAGE,
	ARTICLE_MESSAGE,
	CONTACT_MESSAGE,
	INDUSTRY_MESSAGE,
	LEGAL_MESSAGE,
	NAV_MESSAGE,
	SEO_MESSAGE,
	SERVICE_MESSAGE,
	WORK_MESSAGE,
} from "@/messages";
import {
	articlePath,
	industryPath,
	markdownPath,
	ROUTE,
	servicePath,
	workPath,
} from "@/shared/routes";
import { A, S } from "@mobily/ts-belt";
import {
	blocks,
	bulletList,
	commaList,
	heading,
	linkWithNote,
	quote,
} from "./markdown/format";
import { technologyNames } from "./markdown/sections";

export const LLMS_ARTICLE_LIMIT = 30;

const TITLE_LEVEL = 1;
const SECTION_LEVEL = 2;
const SPACE = " ";
const FULL_STOP = ".";
const TRAILING_NEWLINE = "\n";
const LLMS = SEO_MESSAGE.LLMS;

const twinEntry = (label: string, path: string, note: string): string =>
	linkWithNote(label, absoluteUrl(markdownPath(path)), note);

const section = (title: string, entries: readonly string[]): string =>
	blocks([heading(SECTION_LEVEL, title), bulletList(entries)]);

const contactChannel = (channel: TContactChannelInfo): string =>
	LLMS.CONTACT_CHANNEL(channel.email, S.toLowerCase(channel.label));

export const llmsOverview = (): string =>
	blocks([
		`${LLMS.OVERVIEW}${SPACE}${LLMS.MARKDOWN_NOTE}`,
		`${LLMS.CONTACT_LEAD}${SPACE}${commaList(A.map(CONTACT_CHANNELS, contactChannel))}${FULL_STOP}`,
	]);

const companyEntries = (): readonly string[] => [
	twinEntry(APP_MESSAGE.BREADCRUMB_HOME, ROUTE.HOME, site.description),
	twinEntry(NAV_MESSAGE.ABOUT, ROUTE.ABOUT, ABOUT_MESSAGE.META_DESCRIPTION),
	twinEntry(NAV_MESSAGE.SERVICES, ROUTE.SERVICES, SERVICE_MESSAGE.DESCRIPTION),
	twinEntry(
		NAV_MESSAGE.INDUSTRIES,
		ROUTE.INDUSTRIES,
		INDUSTRY_MESSAGE.DESCRIPTION,
	),
	twinEntry(NAV_MESSAGE.WORK, ROUTE.WORK, WORK_MESSAGE.META_DESCRIPTION),
	twinEntry(
		NAV_MESSAGE.ARTICLES,
		ROUTE.ARTICLES,
		ARTICLE_MESSAGE.LISTING_DESCRIPTION,
	),
	twinEntry(
		CONTACT_MESSAGE.META_TITLE,
		ROUTE.CONTACT,
		CONTACT_MESSAGE.META_DESCRIPTION,
	),
];

const serviceEntry = (service: TService): string =>
	twinEntry(service.name, servicePath(service.slug), service.summary);

const industryEntry = (industry: TIndustry): string =>
	twinEntry(industry.name, industryPath(industry.slug), industry.summary);

const studyEntry = (study: TCaseStudy): string =>
	twinEntry(
		study.project,
		workPath(study.slug),
		SEO_MESSAGE.MARKDOWN.STUDY_NOTE(study.year, study.summary),
	);

const articleEntry = (article: TArticleSummary): string =>
	twinEntry(
		article.title,
		articlePath(article.slug),
		SEO_MESSAGE.MARKDOWN.DATED_NOTE(article.date, article.excerpt),
	);

export const marketplaceEntries = (): readonly string[] => [
	linkWithNote(
		LLMS.MARKETPLACE_LABEL,
		absoluteUrl(ROUTE.MARKETPLACE),
		LLMS.MARKETPLACE_NOTE,
	),
	linkWithNote(
		LLMS.MARKETPLACE_CATALOG_LABEL,
		absoluteUrl(ROUTE.MARKETPLACE_CATALOG),
		LLMS.MARKETPLACE_CATALOG_NOTE,
	),
	linkWithNote(
		LLMS.MARKETPLACE_LICENSES_LABEL,
		absoluteUrl(ROUTE.MARKETPLACE_LICENSES),
		LLMS.MARKETPLACE_LICENSES_NOTE,
	),
];

const resourceEntries = (): readonly string[] => [
	linkWithNote(
		LLMS.LLMS_FULL_LABEL,
		absoluteUrl(ROUTE.LLMS_FULL),
		LLMS.LLMS_FULL_NOTE,
	),
	linkWithNote(
		LLMS.SITEMAP_LABEL,
		absoluteUrl(ROUTE.SITEMAP),
		LLMS.SITEMAP_NOTE,
	),
	linkWithNote(LLMS.RSS_LABEL, absoluteUrl(ROUTE.RSS), LLMS.RSS_NOTE),
	linkWithNote(
		LLMS.JSON_FEED_LABEL,
		absoluteUrl(ROUTE.FEED_JSON),
		LLMS.JSON_FEED_NOTE,
	),
];

const optionalEntries = (
	articles: readonly TArticleSummary[],
): readonly string[] => [
	...A.map(A.drop(articles, LLMS_ARTICLE_LIMIT), articleEntry),
	twinEntry(
		LEGAL_MESSAGE.PRIVACY_TITLE,
		ROUTE.PRIVACY,
		LEGAL_MESSAGE.PRIVACY_DESCRIPTION,
	),
	twinEntry(
		LEGAL_MESSAGE.TERMS_TITLE,
		ROUTE.TERMS,
		LEGAL_MESSAGE.TERMS_DESCRIPTION,
	),
];

export const llmsText = (
	articles: readonly TArticleSummary[],
	studies: readonly TCaseStudy[],
): string =>
	`${blocks([
		heading(TITLE_LEVEL, site.name),
		quote(site.description),
		llmsOverview(),
		section(LLMS.SECTION_COMPANY, companyEntries()),
		section(LLMS.SECTION_SERVICES, A.map(services, serviceEntry)),
		section(LLMS.SECTION_INDUSTRIES, A.map(industries, industryEntry)),
		section(LLMS.SECTION_CASE_STUDIES, A.map(studies, studyEntry)),
		section(LLMS.SECTION_TECHNOLOGY, [
			twinEntry(LLMS.TECHNOLOGY_LABEL, ROUTE.ABOUT, technologyNames()),
		]),
		section(LLMS.SECTION_MARKETPLACE, marketplaceEntries()),
		section(
			LLMS.SECTION_ARTICLES,
			A.map(A.take(articles, LLMS_ARTICLE_LIMIT), articleEntry),
		),
		section(LLMS.SECTION_RESOURCES, resourceEntries()),
		section(LLMS.SECTION_OPTIONAL, optionalEntries(articles)),
	])}${TRAILING_NEWLINE}`;
