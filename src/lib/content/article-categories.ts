import { articleCategoryIntros } from "@/content/article-categories";
import type { TArticle, TArticleCategory } from "@/content/types";
import { ARTICLE_MESSAGE } from "@/messages";
import { A, D, O, pipe } from "@mobily/ts-belt";

const categoryIntro = (slug: string, name: string): string =>
	O.getWithDefault(
		D.get(articleCategoryIntros, slug),
		ARTICLE_MESSAGE.CATEGORY_INTRO_FALLBACK(name),
	);

export const articleCategory = (
	articles: readonly TArticle[],
	slug: string,
): TArticleCategory | undefined => {
	const members = A.filter(
		articles,
		(article: TArticle): boolean => article.categorySlug === slug,
	);
	return pipe(
		A.head(members),
		O.map(
			(first: TArticle): TArticleCategory => ({
				slug,
				name: first.category,
				intro: categoryIntro(slug, first.category),
				articles: members,
			}),
		),
		O.toUndefined,
	);
};
