import "server-only";

import { site } from "@/content/site";
import type { TArticle, TArticleSummary } from "@/content/types";
import {
	CMS_ARTICLE_STATUS,
	cmsPublicationDate,
	type TCmsArticle,
	type TCmsOverride,
} from "@/lib/cms";
import { renderMarkdown } from "@/lib/markdown/render";
import { A } from "@mobily/ts-belt";
import { categorySlug } from "./fields";
import { renderedArticleFields } from "./rendered-fields";

const isPublished = (override: TCmsOverride): boolean =>
	!override.deleted &&
	override.article?.status === CMS_ARTICLE_STATUS.PUBLISHED;

export const cmsArticleSummary = (article: TCmsArticle): TArticleSummary => ({
	slug: article.slug,
	title: article.title,
	excerpt: article.excerpt,
	category: article.category,
	categorySlug: categorySlug(article.category),
	tags: article.tags,
	service: article.service,
	date: article.date,
	updated: cmsPublicationDate(article.updatedAt),
	thumbnail: article.thumbnail || undefined,
	thumbnailAlt: article.thumbnailAlt || undefined,
	metaTitle: article.metaTitle || undefined,
	metaDescription: article.metaDescription || undefined,
});

const toArticle = async (article: TCmsArticle): Promise<TArticle> => {
	const rendered = await renderMarkdown(article.bodyMarkdown, {
		siteUrl: site.url,
	});
	return { ...cmsArticleSummary(article), ...renderedArticleFields(rendered) };
};

export const replacedSourceSlugs = (
	overrides: readonly TCmsOverride[],
): ReadonlySet<string> =>
	new Set<string>(
		A.filterMap(
			overrides,
			(override: TCmsOverride): string | undefined =>
				override.sourceSlug || undefined,
		),
	);

export const publishedCmsEntries = (
	overrides: readonly TCmsOverride[],
): readonly TCmsArticle[] =>
	A.filterMap(
		A.filter(overrides, isPublished),
		(override: TCmsOverride): TCmsArticle | undefined =>
			override.article ?? undefined,
	);

export const publishedCmsArticles = async (
	overrides: readonly TCmsOverride[],
): Promise<TArticle[]> =>
	Promise.all(A.map(publishedCmsEntries(overrides), toArticle));
