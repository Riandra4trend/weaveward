import { sharedOpenGraph } from "@/content/metadata";
import type { TArticle, TArticleCategory } from "@/content/types";
import { canonicalAlternates, pageAlternates } from "@/lib/seo/alternates";
import { ARTICLE_MESSAGE } from "@/messages";
import { articleCategoryPath, articlePath, ROUTE } from "@/shared/routes";
import type { Metadata } from "next";

const OPEN_GRAPH_ARTICLE = "article";

const NOINDEX_FOLLOW = { index: false, follow: true };

export const articleListingMetadata = (filtered: boolean): Metadata => ({
	title: ARTICLE_MESSAGE.LISTING_TITLE,
	description: ARTICLE_MESSAGE.LISTING_DESCRIPTION,
	alternates: pageAlternates(ROUTE.ARTICLES),
	...(filtered ? { robots: NOINDEX_FOLLOW } : {}),
});

export const articleCategoryMetadata = (
	category: TArticleCategory,
): Metadata => ({
	title: ARTICLE_MESSAGE.CATEGORY_TITLE(category.name),
	description: category.intro,
	alternates: canonicalAlternates(articleCategoryPath(category.slug)),
});

export const articleMetadata = (article: TArticle): Metadata => {
	const title = article.metaTitle || article.title;
	const description = article.metaDescription || article.excerpt;
	const path = articlePath(article.slug);
	return {
		title,
		description,
		alternates: pageAlternates(path),
		openGraph: {
			type: OPEN_GRAPH_ARTICLE,
			...sharedOpenGraph,
			title,
			description,
			url: path,
			publishedTime: article.date || undefined,
			modifiedTime: article.updated || undefined,
			...(article.thumbnail
				? {
						images: [
							{
								url: article.thumbnail,
								alt: article.thumbnailAlt || article.title,
							},
						],
					}
				: {}),
		},
	};
};
