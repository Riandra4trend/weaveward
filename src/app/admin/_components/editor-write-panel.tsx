"use client";

import type { FC, ReactElement } from "react";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";
import { EDITOR_FIELD_ID, EDITOR_ROWS } from "../_constants/editor-dom";
import type { TArticleEditor } from "../_hooks/use-article-editor";
import { MarkdownToolbar } from "./markdown-toolbar";

export type TEditorWritePanelProps = {
	editor: TArticleEditor;
};

export const EditorWritePanel: FC<TEditorWritePanelProps> = (
	props,
): ReactElement => (
	<div
		role="tabpanel"
		id={EDITOR_FIELD_ID.WRITE_PANEL}
		aria-labelledby={EDITOR_FIELD_ID.WRITE_TAB}
	>
		<MarkdownToolbar onInsert={props.editor.changes.insertMarkdown} />
		<textarea
			ref={props.editor.elements.body}
			id={EDITOR_FIELD_ID.BODY}
			className={styles.bodyInput}
			value={props.editor.state.form.bodyMarkdown}
			spellCheck
			rows={EDITOR_ROWS.BODY}
			placeholder={CMS_MESSAGE.EDITOR.BODY_PLACEHOLDER}
			onChange={(event): void =>
				props.editor.changes.edit({ bodyMarkdown: event.target.value })
			}
		/>
	</div>
);
