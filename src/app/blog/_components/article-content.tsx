import type { TArticle } from "@/content/types";
import { ARTICLE_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import Image from "next/image";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { ARTICLE_QUERY } from "../_constants/article-query";
import { articleFilterPath } from "../_utils/article-query";
import styles from "../blog.module.css";
import { CopyLink } from "./copy-link";

export type TArticleContentProps = {
	article: TArticle;
};

const COVER_SIZES = "(max-width: 900px) 100vw, 720px";

export const ArticleContent: FC<TArticleContentProps> = (
	props,
): ReactElement => {
	const article = props.article;
	return (
		<div>
			{article.thumbnail ? (
				<div className={styles.cover}>
					<Image
						src={article.thumbnail}
						alt={article.thumbnailAlt || article.title}
						fill
						sizes={COVER_SIZES}
						unoptimized
						preload
					/>
				</div>
			) : null}
			<article
				className="prose"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: article HTML comes from the repository Markdown renderer, which drops raw HTML and runs rehype-sanitize
				dangerouslySetInnerHTML={{ __html: article.html }}
			/>
			<div className={styles.articleEnd}>
				<div className={styles.tags}>
					{A.map(
						article.tags,
						(tag: string): ReactElement => (
							<Link key={tag} href={articleFilterPath(ARTICLE_QUERY.TAG, tag)}>
								{ARTICLE_MESSAGE.TAG_SYMBOL}
								{tag}
							</Link>
						),
					)}
				</div>
				<CopyLink />
			</div>
		</div>
	);
};
