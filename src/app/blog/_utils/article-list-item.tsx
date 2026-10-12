import { ArticleCard } from "@/components/article-card";
import type { TArticle } from "@/content/types";
import type { ReactNode } from "react";
import type { TArticleSearchable } from "./filter-articles";

export type TArticleListItem = TArticleSearchable & {
	card: ReactNode;
};

export const toArticleListItem = (article: TArticle): TArticleListItem => ({
	slug: article.slug,
	title: article.title,
	excerpt: article.excerpt,
	category: article.category,
	categorySlug: article.categorySlug,
	tags: article.tags,
	service: article.service,
	card: <ArticleCard article={article} />,
});
