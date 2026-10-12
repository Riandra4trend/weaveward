import { ArticleCard } from "@/components/article-card";
import { Eyebrow } from "@/components/eyebrow";
import type { TArticle } from "@/content/types";
import { ARTICLE_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import styles from "../blog.module.css";

export type TRelatedArticlesProps = {
	articles: readonly TArticle[];
};

export const RelatedArticles: FC<TRelatedArticlesProps> = (
	props,
): ReactElement => (
	<section className="section section-soft">
		<div className="container">
			<div className={styles.relatedHeader}>
				<div>
					<Eyebrow>{ARTICLE_MESSAGE.RELATED_EYEBROW}</Eyebrow>
					<h2>{ARTICLE_MESSAGE.RELATED_TITLE}</h2>
				</div>
				<Link href={ROUTE.ARTICLES} className="text-link">
					{ARTICLE_MESSAGE.RELATED_LINK}
				</Link>
			</div>
			<div className="grid-3">
				{A.map(
					props.articles,
					(item: TArticle): ReactElement => (
						<ArticleCard key={item.slug} article={item} />
					),
				)}
			</div>
		</div>
	</section>
);
