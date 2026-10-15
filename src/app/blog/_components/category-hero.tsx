import { Breadcrumbs, type TBreadcrumbItem } from "@/components/breadcrumbs";
import { Eyebrow } from "@/components/eyebrow";
import type { TArticleCategory } from "@/content/types";
import { ARTICLE_MESSAGE } from "@/messages";
import { articleCategoryPath, ROUTE } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { articleCountLabel } from "../_utils/article-labels";
import styles from "../blog.module.css";

export type TCategoryHeroProps = {
	category: TArticleCategory;
};

const breadcrumbItems = (
	category: TArticleCategory,
): readonly TBreadcrumbItem[] => [
	{ label: ARTICLE_MESSAGE.BREADCRUMB, href: ROUTE.ARTICLES },
	{ label: category.name },
];

export const CategoryHero: FC<TCategoryHeroProps> = (props): ReactElement => (
	<section className="page-hero">
		<div className="container">
			<Breadcrumbs
				items={breadcrumbItems(props.category)}
				path={articleCategoryPath(props.category.slug)}
			/>
			<div className={styles.intro}>
				<Eyebrow>{ARTICLE_MESSAGE.HERO_EYEBROW}</Eyebrow>
				<h1>{ARTICLE_MESSAGE.CATEGORY_TITLE(props.category.name)}</h1>
				<p>{props.category.intro}</p>
				<div className={styles.categoryCount}>
					{articleCountLabel(A.length(props.category.articles))}
				</div>
			</div>
		</div>
	</section>
);
