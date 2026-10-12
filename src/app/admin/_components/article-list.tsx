"use client";

import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TCmsArticle } from "@/lib/cms/types";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";
import { ArticleRow } from "./article-row";

export type TArticleListProps = {
	articles: readonly TCmsArticle[];
	searching: boolean;
	onOpen: (id: string) => void;
	onCreate: () => void;
};

export type TLibraryEmptyProps = {
	searching: boolean;
	onCreate: () => void;
};

export const LibraryEmpty: FC<TLibraryEmptyProps> = (props): ReactElement => (
	<div className={styles.empty}>
		<h2>{CMS_MESSAGE.LIBRARY.EMPTY_TITLE}</h2>
		<p>
			{props.searching
				? CMS_MESSAGE.LIBRARY.EMPTY_SEARCH
				: CMS_MESSAGE.LIBRARY.EMPTY_START}
		</p>
		<button
			type="button"
			className={styles.secondaryButton}
			onClick={props.onCreate}
		>
			{CMS_MESSAGE.LIBRARY.CREATE_ARTICLE}
		</button>
	</div>
);

export const ArticleList: FC<TArticleListProps> = (props): ReactElement => (
	<div className={styles.articleList}>
		<div className={styles.listHeader}>
			<span>{CMS_MESSAGE.LIBRARY.COLUMN_ARTICLE}</span>
			<span>{CMS_MESSAGE.LIBRARY.COLUMN_STATUS}</span>
			<span>{CMS_MESSAGE.LIBRARY.COLUMN_UPDATED}</span>
			<span />
		</div>
		{A.isNotEmpty(props.articles) ? (
			A.map(
				props.articles,
				(article): ReactElement => (
					<ArticleRow
						key={article.id}
						article={article}
						onOpen={props.onOpen}
					/>
				),
			)
		) : (
			<LibraryEmpty searching={props.searching} onCreate={props.onCreate} />
		)}
	</div>
);
