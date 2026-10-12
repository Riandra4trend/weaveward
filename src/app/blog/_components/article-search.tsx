import { ARTICLE_MESSAGE } from "@/messages";
import type { ChangeEventHandler, FC, ReactElement } from "react";
import { ARTICLE_DOM_ID } from "../_constants/article-dom";
import styles from "../blog.module.css";

export type TArticleSearchProps = {
	value: string;
	resultLabel: string;
	onChange: ChangeEventHandler<HTMLInputElement>;
	onClear: () => void;
};

const SearchIcon: FC = (): ReactElement => (
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="1.5"
		aria-hidden="true"
	>
		<circle cx="10.8" cy="10.8" r="6.8" />
		<path d="m16 16 4.5 4.5" />
	</svg>
);

export const ArticleSearch: FC<TArticleSearchProps> = (props): ReactElement => (
	<div className={styles.toolbar}>
		<div className={styles.search}>
			<label htmlFor={ARTICLE_DOM_ID.SEARCH} className="sr-only">
				{ARTICLE_MESSAGE.SEARCH_LABEL}
			</label>
			<SearchIcon />
			<input
				id={ARTICLE_DOM_ID.SEARCH}
				type="search"
				placeholder={ARTICLE_MESSAGE.SEARCH_PLACEHOLDER}
				value={props.value}
				onChange={props.onChange}
			/>
			{props.value ? (
				<button
					className={styles.clearSearch}
					type="button"
					aria-label={ARTICLE_MESSAGE.CLEAR_SEARCH}
					onClick={props.onClear}
				>
					{ARTICLE_MESSAGE.REMOVE_SYMBOL}
				</button>
			) : null}
		</div>
		<p className={styles.count} aria-live="polite">
			{props.resultLabel}
		</p>
	</div>
);
