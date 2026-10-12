"use client";

import type { FC, ReactElement } from "react";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";
import type { TArticleEditor } from "../_hooks/use-article-editor";

export type TArticleActionsPanelProps = {
	editor: TArticleEditor;
};

export const ArticleActionsPanel: FC<TArticleActionsPanelProps> = (
	props,
): ReactElement => (
	<section className={styles.panel}>
		<h2>{CMS_MESSAGE.EDITOR_SIDEBAR.ACTIONS}</h2>
		{props.editor.published ? (
			<button
				type="button"
				className={styles.secondaryButton}
				disabled={props.editor.pending}
				onClick={props.editor.saving.unpublish}
			>
				{CMS_MESSAGE.EDITOR_SIDEBAR.MOVE_TO_DRAFT}
			</button>
		) : null}
		<button
			type="button"
			className={styles.dangerButton}
			disabled={props.editor.pending}
			onClick={props.editor.removal.remove}
		>
			{CMS_MESSAGE.EDITOR_SIDEBAR.DELETE}
		</button>
	</section>
);
