import { industries } from "@/content/industries";
import { privacyPolicy } from "@/content/legal/privacy";
import { termsOfUse } from "@/content/legal/terms";
import { services } from "@/content/services";
import { absoluteUrl } from "@/content/site";
import type {
	TArticleSummary,
	TCaseStudy,
	TIndustry,
	TService,
} from "@/content/types";
import {
	articlePath,
	industryPath,
	ROUTE,
	servicePath,
	workPath,
} from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import type { MetadataRoute } from "next";
import { siteDateTime } from "./date";

export type TSitemapEntry = MetadataRoute.Sitemap[number];

const STATIC_PATHS: readonly string[] = [
	ROUTE.HOME,
	ROUTE.SERVICES,
	ROUTE.WORK,
	ROUTE.INDUSTRIES,
	ROUTE.ABOUT,
	ROUTE.CONTACT,
	ROUTE.ARTICLES,
];

const page = (path: string): TSitemapEntry => ({ url: absoluteUrl(path) });

const withImage = (image: string | undefined): Partial<TSitemapEntry> =>
	image ? { images: [absoluteUrl(image)] } : {};

const legalPage = (path: string, updated: string): TSitemapEntry => ({
	url: absoluteUrl(path),
	lastModified: siteDateTime(updated),
});

const studyPage = (study: TCaseStudy): TSitemapEntry => ({
	url: absoluteUrl(workPath(study.slug)),
	...withImage(study.cover),
});

const articlePage = (article: TArticleSummary): TSitemapEntry => ({
	url: absoluteUrl(articlePath(article.slug)),
	lastModified: siteDateTime(article.updated || article.date),
	...withImage(article.thumbnail),
});

export const sitemapEntries = (
	articles: readonly TArticleSummary[],
	studies: readonly TCaseStudy[],
): MetadataRoute.Sitemap => [
	...A.map(STATIC_PATHS, page),
	legalPage(ROUTE.PRIVACY, privacyPolicy.updated),
	legalPage(ROUTE.TERMS, termsOfUse.updated),
	...A.map(
		services,
		(service: TService): TSitemapEntry => page(servicePath(service.slug)),
	),
	...A.map(
		industries,
		(industry: TIndustry): TSitemapEntry => page(industryPath(industry.slug)),
	),
	...A.map(studies, studyPage),
	...A.map(articles, articlePage),
];
