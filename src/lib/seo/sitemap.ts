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
	articleCategoryPath,
	articlePath,
	industryPath,
	ROUTE,
	servicePath,
	workPath,
} from "@/shared/routes";
import { A, pipe } from "@mobily/ts-belt";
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
	ROUTE.MARKETPLACE,
	ROUTE.MARKETPLACE_CATALOG,
	ROUTE.MARKETPLACE_LICENSES,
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

const lastChanged = (article: TArticleSummary): string =>
	article.updated || article.date;

const articlePage = (article: TArticleSummary): TSitemapEntry => ({
	url: absoluteUrl(articlePath(article.slug)),
	lastModified: siteDateTime(lastChanged(article)),
	...withImage(article.thumbnail),
});

const NO_DAY = "";

const newestChange = (articles: readonly TArticleSummary[]): string =>
	A.reduce(
		articles,
		NO_DAY,
		(newest: string, article: TArticleSummary): string =>
			lastChanged(article) > newest ? lastChanged(article) : newest,
	);

const categoryPage = (
	articles: readonly TArticleSummary[],
	slug: string,
): TSitemapEntry => ({
	url: absoluteUrl(articleCategoryPath(slug)),
	lastModified: siteDateTime(
		newestChange(
			A.filter(
				articles,
				(article: TArticleSummary): boolean => article.categorySlug === slug,
			),
		),
	),
});

const categoryPages = (
	articles: readonly TArticleSummary[],
): readonly TSitemapEntry[] =>
	pipe(
		articles,
		A.map((article: TArticleSummary): string => article.categorySlug),
		A.uniq,
		A.map((slug: string): TSitemapEntry => categoryPage(articles, slug)),
	);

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
	...categoryPages(articles),
	...A.map(articles, articlePage),
];
