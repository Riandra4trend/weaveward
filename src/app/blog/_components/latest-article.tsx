import { Arrow } from "@/components/arrow";
import type { TArticle } from "@/content/types";
import { formatDate } from "@/lib/utils";
import { APP_MESSAGE, ARTICLE_MESSAGE } from "@/messages";
import { articlePath } from "@/shared/routes";
import Image from "next/image";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { ARTICLE_DOM_ID } from "../_constants/article-dom";
import styles from "./latest-article.module.css";

export type TLatestArticleProps = {
	article: TArticle;
};

const IMAGE_SIZES = "(max-width: 800px) 100vw, 640px";

const IMAGE_LOADING = "eager";

export const LatestArticle: FC<TLatestArticleProps> = (props): ReactElement => {
	const article = props.article;
	return (
		<section
			className={styles.section}
			aria-labelledby={ARTICLE_DOM_ID.LATEST_HEADING}
		>
			<div className="container">
				<h2 id={ARTICLE_DOM_ID.LATEST_HEADING} className={styles.heading}>
					{ARTICLE_MESSAGE.LATEST_HEADING}
				</h2>
				<article className={styles.card}>
					{article.thumbnail ? (
						<div className={styles.media}>
							<Image
								src={article.thumbnail}
								alt={article.thumbnailAlt ?? article.title}
								fill
								sizes={IMAGE_SIZES}
								loading={IMAGE_LOADING}
								unoptimized
							/>
						</div>
					) : null}
					<div className={styles.body}>
						<div className={styles.meta}>
							<span className={styles.category}>{article.category}</span>
							{article.date ? (
								<time dateTime={article.date}>{formatDate(article.date)}</time>
							) : null}
							<span>
								{article.readingMinutes} {APP_MESSAGE.MINUTES_READ}
							</span>
						</div>
						<h3 className={styles.title}>
							<Link href={articlePath(article.slug)} className={styles.link}>
								{article.title}
							</Link>
						</h3>
						<p className={styles.excerpt}>{article.excerpt}</p>
						<span className={styles.more} aria-hidden="true">
							{ARTICLE_MESSAGE.LATEST_LINK} <Arrow />
						</span>
					</div>
				</article>
			</div>
		</section>
	);
};
