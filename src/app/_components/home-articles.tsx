import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { ArticleCard } from "@/components/article-card";
import { Arrow } from "@/components/arrow";
import { SectionHeading } from "@/components/section-heading";
import type { TArticle } from "@/content/types";
import { HOME_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";

export type THomeArticlesProps = {
	articles: readonly TArticle[];
};

export const HomeArticles: FC<THomeArticlesProps> = (props): ReactElement => (
	<section className="section section-soft">
		<div className="container">
			<div className="section-top">
				<SectionHeading
					eyebrow={HOME_MESSAGE.ARTICLES_EYEBROW}
					title={HOME_MESSAGE.ARTICLES_TITLE}
					description={HOME_MESSAGE.ARTICLES_DESCRIPTION}
				/>
				<Link className="text-link" href={ROUTE.ARTICLES}>
					{HOME_MESSAGE.ARTICLES_LINK} <Arrow />
				</Link>
			</div>
			<div className="grid-3">
				{A.map(
					props.articles,
					(article: TArticle): ReactElement => (
						<ArticleCard article={article} key={article.slug} />
					),
				)}
			</div>
		</div>
	</section>
);
