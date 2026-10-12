"use client";

import type { FC, ReactElement } from "react";
import { CMS_MESSAGE } from "@/messages";
import { articlePath } from "@/shared/routes";
import styles from "../admin.module.css";
import {
	EDITOR_FIELD_ID,
	EDITOR_LIMIT,
	EDITOR_ROWS,
} from "../_constants/editor-dom";
import type { TArticleEditor } from "../_hooks/use-article-editor";
import { countLabel } from "../_utils/admin-format";

export type TEditorBasicsPanelProps = {
	editor: TArticleEditor;
};

export const EditorBasicsPanel: FC<TEditorBasicsPanelProps> = (
	props,
): ReactElement => {
	const editor = props.editor;
	const form = editor.state.form;
	return (
		<section className={styles.panel}>
			<label htmlFor={EDITOR_FIELD_ID.TITLE}>
				{CMS_MESSAGE.EDITOR.TITLE_LABEL}
			</label>
			<input
				ref={editor.elements.title}
				id={EDITOR_FIELD_ID.TITLE}
				className={styles.titleInput}
				value={form.title}
				maxLength={EDITOR_LIMIT.TITLE}
				placeholder={CMS_MESSAGE.EDITOR.TITLE_PLACEHOLDER}
				onChange={(event): void =>
					editor.changes.changeTitle(event.target.value)
				}
			/>
			<label htmlFor={EDITOR_FIELD_ID.SLUG}>
				{CMS_MESSAGE.EDITOR.SLUG_LABEL}
			</label>
			<div className={styles.slugField}>
				<span>{articlePath("")}</span>
				<input
					id={EDITOR_FIELD_ID.SLUG}
					value={form.slug}
					maxLength={EDITOR_LIMIT.SLUG}
					disabled={editor.slugLocked}
					onChange={(event): void =>
						editor.changes.changeSlug(event.target.value)
					}
				/>
			</div>
			<p className={styles.fieldHelp}>
				{editor.slugLocked
					? CMS_MESSAGE.EDITOR.SLUG_LOCKED_HELP
					: CMS_MESSAGE.EDITOR.SLUG_HELP}
			</p>
			<label htmlFor={EDITOR_FIELD_ID.EXCERPT}>
				{CMS_MESSAGE.EDITOR.EXCERPT_LABEL}
			</label>
			<textarea
				id={EDITOR_FIELD_ID.EXCERPT}
				value={form.excerpt}
				rows={EDITOR_ROWS.EXCERPT}
				maxLength={EDITOR_LIMIT.EXCERPT}
				placeholder={CMS_MESSAGE.EDITOR.EXCERPT_PLACEHOLDER}
				onChange={(event): void =>
					editor.changes.edit({ excerpt: event.target.value })
				}
			/>
			<p className={styles.fieldHelp}>
				{countLabel(CMS_MESSAGE.EDITOR.EXCERPT_COUNT, form.excerpt.length)}
			</p>
		</section>
	);
};
