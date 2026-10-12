"use client";

import type { FC, ReactElement } from "react";
import type { TCmsArticle } from "@/lib/cms/types";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";
import { formatAdminDate } from "../_utils/admin-format";
import { StatusBadge } from "./status-badge";

export type TArticleRowProps = {
	article: TCmsArticle;
	onOpen: (id: string) => void;
};

export const ArticleRow: FC<TArticleRowProps> = (props): ReactElement => (
	<button
		type="button"
		className={styles.articleRow}
		onClick={(): void => props.onOpen(props.article.id)}
	>
		<div className={styles.rowTitle}>
			<span className={styles.documentIcon} aria-hidden="true">
				{CMS_MESSAGE.LIBRARY.ROW_ICON}
			</span>
			<div>
				<strong>{props.article.title}</strong>
				<span>{props.article.category}</span>
			</div>
		</div>
		<StatusBadge status={props.article.status} />
		<time className={styles.rowDate} dateTime={props.article.updatedAt}>
			{formatAdminDate(props.article.updatedAt || props.article.date)}
		</time>
		<span className={styles.editLink}>{CMS_MESSAGE.LIBRARY.EDIT}</span>
	</button>
);
