import type { TArticle } from "@/content/types";
import { formatDate } from "@/lib/utils";
import { APP_MESSAGE } from "@/messages";
import { articlePath } from "@/shared/routes";
import Image from "next/image";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "./arrow";

export type TArticleCardProps = {
	article: TArticle;
};

const THUMB_SIZES = "(max-width: 700px) 100vw, 33vw";

export const ArticleCard: FC<TArticleCardProps> = (props): ReactElement => {
	const article = props.article;
	return (
		<Link href={articlePath(article.slug)} className="article-card">
			{article.thumbnail && (
				<div className="article-thumb">
					<Image
						src={article.thumbnail}
						alt={article.thumbnailAlt ?? article.title}
						fill
						sizes={THUMB_SIZES}
						unoptimized
					/>
				</div>
			)}
			<div className="card-meta">
				<span>{article.category}</span>
				<span>
					{article.readingMinutes} {APP_MESSAGE.MINUTES_READ}
				</span>
			</div>
			<h3>{article.title}</h3>
			<p>{article.excerpt}</p>
			<div className="article-card-bottom">
				<time dateTime={article.date}>{formatDate(article.date)}</time>
				<Arrow />
			</div>
		</Link>
	);
};
