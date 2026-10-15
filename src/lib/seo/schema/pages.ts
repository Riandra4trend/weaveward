import { industries } from "@/content/industries";
import { services } from "@/content/services";
import { site } from "@/content/site";
import type {
	TArticleCategory,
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
	SERVICE_MESSAGE,
	WORK_MESSAGE,
} from "@/messages";
import {
	articleCategoryPath,
	articlePath,
	industryPath,
	ROUTE,
	servicePath,
	workPath,
} from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import { collectionPageJsonLd, type TListEntry } from "./collection";
import { SCHEMA_TYPE, type TSchemaNode } from "./constants";
import { organizationId, reference } from "./ids";
import { pageJsonLd } from "./web-page";

export type TLegalPageSchemaInput = {
	path: string;
	name: string;
	description: string;
};

export const homeJsonLd = (): TSchemaNode =>
	pageJsonLd({
		type: SCHEMA_TYPE.WEB_PAGE,
		path: ROUTE.HOME,
		name: APP_MESSAGE.SITE_TITLE_DEFAULT,
		description: site.description,
		breadcrumb: false,
		about: reference(organizationId()),
	});

export const aboutJsonLd = (): TSchemaNode =>
	pageJsonLd({
		type: SCHEMA_TYPE.ABOUT_PAGE,
		path: ROUTE.ABOUT,
		name: ABOUT_MESSAGE.META_TITLE,
		description: ABOUT_MESSAGE.META_DESCRIPTION,
		breadcrumb: true,
		about: reference(organizationId()),
	});

export const contactJsonLd = (): TSchemaNode =>
	pageJsonLd({
		type: SCHEMA_TYPE.CONTACT_PAGE,
		path: ROUTE.CONTACT,
		name: CONTACT_MESSAGE.META_TITLE,
		description: CONTACT_MESSAGE.META_DESCRIPTION,
		breadcrumb: true,
		about: reference(organizationId()),
	});

export const legalJsonLd = (input: TLegalPageSchemaInput): TSchemaNode =>
	pageJsonLd({
		type: SCHEMA_TYPE.WEB_PAGE,
		path: input.path,
		name: input.name,
		description: input.description,
		breadcrumb: true,
	});

export const servicesJsonLd = (): TSchemaNode =>
	collectionPageJsonLd({
		path: ROUTE.SERVICES,
		name: SERVICE_MESSAGE.TITLE,
		description: SERVICE_MESSAGE.DESCRIPTION,
		entries: A.map(
			services,
			(service: TService): TListEntry => ({
				path: servicePath(service.slug),
				name: service.name,
			}),
		),
	});

export const industriesJsonLd = (): TSchemaNode =>
	collectionPageJsonLd({
		path: ROUTE.INDUSTRIES,
		name: INDUSTRY_MESSAGE.TITLE,
		description: INDUSTRY_MESSAGE.DESCRIPTION,
		entries: A.map(
			industries,
			(industry: TIndustry): TListEntry => ({
				path: industryPath(industry.slug),
				name: industry.name,
			}),
		),
	});

export const workJsonLd = (studies: readonly TCaseStudy[]): TSchemaNode =>
	collectionPageJsonLd({
		path: ROUTE.WORK,
		name: WORK_MESSAGE.META_TITLE,
		description: WORK_MESSAGE.META_DESCRIPTION,
		entries: A.map(
			studies,
			(study: TCaseStudy): TListEntry => ({
				path: workPath(study.slug),
				name: study.project,
			}),
		),
	});

const articleEntry = (article: TArticleSummary): TListEntry => ({
	path: articlePath(article.slug),
	name: article.title,
});

export const articlesJsonLd = (
	articles: readonly TArticleSummary[],
): TSchemaNode =>
	collectionPageJsonLd({
		path: ROUTE.ARTICLES,
		name: ARTICLE_MESSAGE.LISTING_TITLE,
		description: ARTICLE_MESSAGE.LISTING_DESCRIPTION,
		entries: A.map(articles, articleEntry),
	});

export const articleCategoryJsonLd = (
	category: TArticleCategory,
): TSchemaNode =>
	collectionPageJsonLd({
		path: articleCategoryPath(category.slug),
		name: ARTICLE_MESSAGE.CATEGORY_TITLE(category.name),
		description: category.intro,
		entries: A.map(category.articles, articleEntry),
	});
