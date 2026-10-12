import { Breadcrumbs, type TBreadcrumbItem } from "@/components/breadcrumbs";
import type { TArticle } from "@/content/types";
import { formatDate } from "@/lib/utils";
import { APP_MESSAGE, ARTICLE_MESSAGE } from "@/messages";
import { articleCategoryPath, articlePath, ROUTE } from "@/shared/routes";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import styles from "../blog.module.css";

export type TArticleHeaderProps = {
	article: TArticle;
};

const breadcrumbItems = (article: TArticle): readonly TBreadcrumbItem[] => [
	{ label: ARTICLE_MESSAGE.BREADCRUMB, href: ROUTE.ARTICLES },
	{ label: article.category, href: articleCategoryPath(article.categorySlug) },
];

export const ArticleHeader: FC<TArticleHeaderProps> = (props): ReactElement => {
	const article = props.article;
	return (
		<section className="page-hero">
			<div className="container">
				<Breadcrumbs
					items={breadcrumbItems(article)}
					path={articlePath(article.slug)}
				/>
				<div className={styles.detailHeader}>
					<Link
						href={articleCategoryPath(article.categorySlug)}
						className={styles.category}
					>
						{article.category}
					</Link>
					<h1>{article.title}</h1>
					<p className={styles.excerpt}>{article.excerpt}</p>
					<div className={styles.byline}>
						<span className={styles.author}>
							<span className={styles.authorIcon} aria-hidden="true">
								{ARTICLE_MESSAGE.AUTHOR_INITIAL}
							</span>
							{ARTICLE_MESSAGE.AUTHOR}
						</span>
						{article.date ? (
							<time dateTime={article.date}>{formatDate(article.date)}</time>
						) : null}
						<span>
							{article.readingMinutes} {APP_MESSAGE.MINUTES_READ}
						</span>
					</div>
				</div>
			</div>
		</section>
	);
};
