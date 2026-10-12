import { ARTICLE_MESSAGE } from "@/messages";
import type { FC, ReactElement } from "react";
import { removeTagLabel, serviceLabel } from "../_utils/article-labels";
import styles from "../blog.module.css";

export type TArticleActiveFiltersProps = {
	tag: string;
	service: string;
	onClearTag: () => void;
	onClearService: () => void;
};

export const ArticleActiveFilters: FC<TArticleActiveFiltersProps> = (
	props,
): ReactElement => (
	<div className={styles.activeTag}>
		<span>{ARTICLE_MESSAGE.FILTERED_BY}</span>
		{props.tag ? (
			<button
				type="button"
				onClick={props.onClearTag}
				aria-label={removeTagLabel(props.tag)}
			>
				{ARTICLE_MESSAGE.TAG_SYMBOL}
				{props.tag} {ARTICLE_MESSAGE.REMOVE_SYMBOL}
			</button>
		) : null}
		{props.service ? (
			<button
				type="button"
				onClick={props.onClearService}
				aria-label={ARTICLE_MESSAGE.REMOVE_SERVICE}
			>
				{serviceLabel(props.service)} {ARTICLE_MESSAGE.REMOVE_SYMBOL}
			</button>
		) : null}
	</div>
);
