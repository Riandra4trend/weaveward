import { ARTICLE_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TArticleListItem } from "../_utils/article-list-item";
import styles from "../blog.module.css";

export type TArticleResultsProps = {
	items: readonly TArticleListItem[];
	onReset: () => void;
};

export const ArticleResults: FC<TArticleResultsProps> = (
	props,
): ReactElement =>
	A.isEmpty(props.items) ? (
		<div className={styles.empty}>
			<h2>{ARTICLE_MESSAGE.EMPTY_TITLE}</h2>
			<p>{ARTICLE_MESSAGE.EMPTY_BODY}</p>
			<button
				type="button"
				className="button button-secondary"
				onClick={props.onReset}
			>
				{ARTICLE_MESSAGE.EMPTY_RESET}
			</button>
		</div>
	) : (
		<div className="grid-3">
			{A.map(
				props.items,
				(item: TArticleListItem): ReactElement => (
					<div key={item.slug}>{item.card}</div>
				),
			)}
		</div>
	);
