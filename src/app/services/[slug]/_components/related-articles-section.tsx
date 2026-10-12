import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { ArticleCard } from "@/components/article-card";
import { SectionHeading } from "@/components/section-heading";
import type { TArticle } from "@/content/types";
import { SERVICE_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";

export type TRelatedArticlesSectionProps = {
	articles: readonly TArticle[];
};

export const RelatedArticlesSection: FC<TRelatedArticlesSectionProps> = (
	props,
): ReactElement => (
	<section className="section">
		<div className="container">
			<div className="section-header">
				<SectionHeading
					eyebrow={SERVICE_MESSAGE.ARTICLES_EYEBROW}
					title={SERVICE_MESSAGE.ARTICLES_TITLE}
				/>
				<Link href={ROUTE.ARTICLES} className="text-link">
					{SERVICE_MESSAGE.ARTICLES_LINK} <Arrow />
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
