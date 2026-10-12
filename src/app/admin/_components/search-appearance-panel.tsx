"use client";

import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";
import {
	EDITOR_FIELD_ID,
	EDITOR_LIMIT,
	EDITOR_ROWS,
} from "../_constants/editor-dom";
import type { TArticleEditor } from "../_hooks/use-article-editor";
import { countLabel, searchPreviewPath } from "../_utils/admin-format";

export type TSearchAppearancePanelProps = {
	editor: TArticleEditor;
};

export const SearchAppearancePanel: FC<TSearchAppearancePanelProps> = (
	props,
): ReactElement => {
	const editor = props.editor;
	const form = editor.state.form;
	const insights = editor.insights;
	return (
		<section className={styles.panel}>
			<h2>{CMS_MESSAGE.EDITOR_SIDEBAR.SEARCH_APPEARANCE}</h2>
			<div className={styles.searchPreview}>
				<span>{searchPreviewPath(form.slug)}</span>
				<strong>{insights.seoTitle}</strong>
				<p>
					{insights.description ||
						CMS_MESSAGE.EDITOR_SIDEBAR.DESCRIPTION_FALLBACK}
				</p>
			</div>
			<label htmlFor={EDITOR_FIELD_ID.META_TITLE}>
				{CMS_MESSAGE.EDITOR_SIDEBAR.SEO_TITLE_LABEL}{" "}
				<span className={styles.optional}>
					{CMS_MESSAGE.EDITOR_SIDEBAR.OPTIONAL}
				</span>
			</label>
			<input
				id={EDITOR_FIELD_ID.META_TITLE}
				value={form.metaTitle}
				maxLength={EDITOR_LIMIT.META_TITLE}
				placeholder={
					form.title || CMS_MESSAGE.EDITOR_SIDEBAR.SEO_TITLE_PLACEHOLDER
				}
				onChange={(event): void =>
					editor.changes.edit({ metaTitle: event.target.value })
				}
			/>
			<p className={styles.fieldHelp}>
				{countLabel(
					CMS_MESSAGE.EDITOR_SIDEBAR.SEO_TITLE_COUNT,
					insights.seoTitle.length,
				)}
			</p>
			<label htmlFor={EDITOR_FIELD_ID.META_DESCRIPTION}>
				{CMS_MESSAGE.EDITOR_SIDEBAR.META_DESCRIPTION_LABEL}{" "}
				<span className={styles.optional}>
					{CMS_MESSAGE.EDITOR_SIDEBAR.OPTIONAL}
				</span>
			</label>
			<textarea
				id={EDITOR_FIELD_ID.META_DESCRIPTION}
				value={form.metaDescription}
				rows={EDITOR_ROWS.META_DESCRIPTION}
				maxLength={EDITOR_LIMIT.META_DESCRIPTION}
				placeholder={CMS_MESSAGE.EDITOR_SIDEBAR.META_DESCRIPTION_PLACEHOLDER}
				onChange={(event): void =>
					editor.changes.edit({ metaDescription: event.target.value })
				}
			/>
			<p className={styles.fieldHelp}>
				{countLabel(
					CMS_MESSAGE.EDITOR_SIDEBAR.DESCRIPTION_COUNT,
					insights.description.length,
				)}
			</p>
			<ul className={styles.editorChecks}>
				{A.map(
					insights.checks,
					(check): ReactElement => (
						<li key={check.label}>
							<span
								className={check.done ? styles.checkDone : styles.checkPending}
								aria-hidden="true"
							>
								{check.done
									? CMS_MESSAGE.EDITOR_SIDEBAR.CHECK_DONE
									: CMS_MESSAGE.EDITOR_SIDEBAR.CHECK_PENDING}
							</span>
							{check.label}
						</li>
					),
				)}
			</ul>
		</section>
	);
};
