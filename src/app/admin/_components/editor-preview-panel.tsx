"use client";

import type { FC, ReactElement } from "react";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";
import { EDITOR_FIELD_ID } from "../_constants/editor-dom";
import type { TArticlePreview } from "../_hooks/use-article-preview";

export type TEditorPreviewPanelProps = {
	preview: TArticlePreview;
};

export const EditorPreviewPanel: FC<TEditorPreviewPanelProps> = (
	props,
): ReactElement => (
	<div
		role="tabpanel"
		id={EDITOR_FIELD_ID.PREVIEW_PANEL}
		aria-labelledby={EDITOR_FIELD_ID.PREVIEW_TAB}
		className={styles.previewPanel}
	>
		{props.preview.previewing ? (
			<p className={styles.fieldHelp} role="status">
				{CMS_MESSAGE.EDITOR.RENDERING}
			</p>
		) : null}
		{props.preview.html ? (
			<article
				className="prose"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: the preview HTML comes from the server's sanitizing Markdown renderer, the same one the public article page uses
				dangerouslySetInnerHTML={{ __html: props.preview.html }}
			/>
		) : (
			<p className={styles.help}>{CMS_MESSAGE.EDITOR.PREVIEW_EMPTY}</p>
		)}
	</div>
);
