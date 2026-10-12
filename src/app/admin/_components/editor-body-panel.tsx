"use client";

import type { FC, ReactElement } from "react";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";
import { EDITOR_TAB } from "../_constants/editor";
import { EDITOR_FIELD_ID } from "../_constants/editor-dom";
import type { TArticleEditor } from "../_hooks/use-article-editor";
import { countLabel } from "../_utils/admin-format";
import { EditorPreviewPanel } from "./editor-preview-panel";
import { EditorWritePanel } from "./editor-write-panel";

export type TEditorBodyPanelProps = {
	editor: TArticleEditor;
};

export const EditorBodyPanel: FC<TEditorBodyPanelProps> = (
	props,
): ReactElement => {
	const editor = props.editor;
	const writing = editor.state.tab === EDITOR_TAB.WRITE;
	return (
		<section className={styles.panel}>
			<div className={styles.bodyHeader}>
				<label htmlFor={EDITOR_FIELD_ID.BODY}>
					{CMS_MESSAGE.EDITOR.BODY_LABEL}
				</label>
				<div
					className={styles.editorTabs}
					role="tablist"
					aria-label={CMS_MESSAGE.EDITOR.VIEW_LABEL}
				>
					<button
						type="button"
						role="tab"
						aria-selected={writing}
						aria-controls={EDITOR_FIELD_ID.WRITE_PANEL}
						id={EDITOR_FIELD_ID.WRITE_TAB}
						onClick={(): void => editor.changes.changeTab(EDITOR_TAB.WRITE)}
					>
						{CMS_MESSAGE.EDITOR.TAB_WRITE}
					</button>
					<button
						type="button"
						role="tab"
						aria-selected={!writing}
						aria-controls={EDITOR_FIELD_ID.PREVIEW_PANEL}
						id={EDITOR_FIELD_ID.PREVIEW_TAB}
						onClick={(): void => editor.changes.changeTab(EDITOR_TAB.PREVIEW)}
					>
						{CMS_MESSAGE.EDITOR.TAB_PREVIEW}
					</button>
				</div>
			</div>
			{writing ? (
				<EditorWritePanel editor={editor} />
			) : (
				<EditorPreviewPanel preview={editor.preview} />
			)}
			<div className={styles.bodyFooter}>
				<span>
					{countLabel(CMS_MESSAGE.EDITOR.WORD_COUNT, editor.insights.words)}
				</span>
				<span>
					{countLabel(
						CMS_MESSAGE.EDITOR.READ_TIME,
						editor.insights.readMinutes,
					)}
				</span>
			</div>
		</section>
	);
};
