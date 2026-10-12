"use client";

import Link from "next/link";
import type { FC, ReactElement } from "react";
import { CMS_ARTICLE_STATUS } from "@/lib/cms/constants";
import { CMS_MESSAGE } from "@/messages";
import { articlePath } from "@/shared/routes";
import styles from "../admin.module.css";
import type { TArticleEditor } from "../_hooks/use-article-editor";

export type TEditorHeadingProps = {
	editor: TArticleEditor;
};

const NEW_TAB = "_blank";
const EXTERNAL_REL = "noopener noreferrer";

export const EditorHeading: FC<TEditorHeadingProps> = (props): ReactElement => {
	const editor = props.editor;
	const article = editor.state.article;
	return (
		<div className={styles.editorHeading}>
			<div>
				<button
					type="button"
					disabled={editor.locked}
					className={styles.backButton}
					onClick={editor.navigation.openLibrary}
				>
					{CMS_MESSAGE.EDITOR.BACK}
				</button>
				<h1>{editor.labels.heading}</h1>
				<p>{editor.labels.status}</p>
			</div>
			<div className={styles.editorActions}>
				{article && editor.published ? (
					<Link
						className={styles.secondaryButton}
						href={articlePath(article.slug)}
						target={NEW_TAB}
						rel={EXTERNAL_REL}
					>
						{CMS_MESSAGE.EDITOR.VIEW_ARTICLE}
					</Link>
				) : null}
				<button
					type="button"
					className={
						editor.published ? styles.primaryButton : styles.secondaryButton
					}
					disabled={editor.locked}
					onClick={editor.saving.saveCurrent}
				>
					{editor.labels.save}
				</button>
				{editor.published ? null : (
					<button
						type="button"
						className={styles.primaryButton}
						disabled={editor.locked}
						onClick={(): Promise<void> =>
							editor.saving.save(CMS_ARTICLE_STATUS.PUBLISHED)
						}
					>
						{CMS_MESSAGE.EDITOR.PUBLISH}{" "}
						<span aria-hidden="true">{CMS_MESSAGE.SHARED.ARROW_RIGHT}</span>
					</button>
				)}
			</div>
		</div>
	);
};
