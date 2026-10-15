import { ARTICLE_MESSAGE } from "@/messages";
import { articleCategoryPath, ROUTE } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { ARIA_CURRENT_PAGE } from "../_constants/article-dom";
import type { TCategoryOption } from "../_utils/filter-articles";
import styles from "../blog.module.css";

export type TCategoryNavProps = {
	categories: readonly TCategoryOption[];
	current: string;
};

export const CategoryNav: FC<TCategoryNavProps> = (props): ReactElement => (
	<nav className={styles.filters} aria-label={ARTICLE_MESSAGE.CATEGORY_NAV}>
		<Link href={ROUTE.ARTICLES} className={styles.filter}>
			{ARTICLE_MESSAGE.ALL_CATEGORIES}
		</Link>
		{A.map(
			props.categories,
			(option: TCategoryOption): ReactElement => (
				<Link
					key={option.slug}
					href={articleCategoryPath(option.slug)}
					className={styles.filter}
					aria-current={
						option.slug === props.current ? ARIA_CURRENT_PAGE : undefined
					}
				>
					{option.name}
				</Link>
			),
		)}
	</nav>
);
