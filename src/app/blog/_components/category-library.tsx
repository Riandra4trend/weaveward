import { ArticleCard } from "@/components/article-card";
import type { TArticle, TArticleCategory } from "@/content/types";
import { ARTICLE_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { ARTICLE_DOM_ID } from "../_constants/article-dom";
import type { TCategoryOption } from "../_utils/filter-articles";
import styles from "../blog.module.css";
import { CategoryNav } from "./category-nav";

export type TCategoryLibraryProps = {
	category: TArticleCategory;
	categories: readonly TCategoryOption[];
};

export const CategoryLibrary: FC<TCategoryLibraryProps> = (
	props,
): ReactElement => (
	<section className="section" aria-labelledby={ARTICLE_DOM_ID.LIBRARY_HEADING}>
		<div className="container">
			<h2 id={ARTICLE_DOM_ID.LIBRARY_HEADING} className={styles.libraryHeading}>
				{ARTICLE_MESSAGE.LIBRARY_HEADING}
			</h2>
			<CategoryNav
				categories={props.categories}
				current={props.category.slug}
			/>
			<div className="grid-3">
				{A.map(
					props.category.articles,
					(article: TArticle): ReactElement => (
						<ArticleCard key={article.slug} article={article} />
					),
				)}
			</div>
		</div>
	</section>
);
