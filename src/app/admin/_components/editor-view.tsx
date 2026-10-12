"use client";

import type { FC, ReactElement } from "react";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";
import type { TArticleEditor } from "../_hooks/use-article-editor";
import type { TWorkspaceAlerts } from "../_hooks/use-workspace-alerts";
import { AdminAlert, AdminNotice } from "./admin-alert";
import { ArticleActionsPanel } from "./article-actions-panel";
import { EditorBasicsPanel } from "./editor-basics-panel";
import { EditorBodyPanel } from "./editor-body-panel";
import { EditorHeading } from "./editor-heading";
import { PublishingPanel } from "./publishing-panel";
import { SearchAppearancePanel } from "./search-appearance-panel";
import { ThumbnailPanel } from "./thumbnail-panel";

export type TEditorViewProps = {
	editor: TArticleEditor;
	alerts: TWorkspaceAlerts;
	categories: readonly string[];
};

export type TEditorLoadingProps = {
	editor: TArticleEditor;
	alerts: TWorkspaceAlerts;
};

export const EditorLoading: FC<TEditorLoadingProps> = (props): ReactElement => (
	<div className={styles.loading} role="status">
		{props.alerts.error ? (
			<>
				<AdminAlert alert={props.alerts.error} />
				<button
					type="button"
					className={styles.secondaryButton}
					disabled={props.editor.busy}
					onClick={props.editor.navigation.openLibrary}
				>
					{CMS_MESSAGE.EDITOR.ALL_ARTICLES}
				</button>
			</>
		) : (
			CMS_MESSAGE.EDITOR.LOADING_ARTICLE
		)}
	</div>
);

export const EditorView: FC<TEditorViewProps> = (props): ReactElement => (
	<>
		<EditorHeading editor={props.editor} />
		{props.alerts.error ? <AdminAlert alert={props.alerts.error} /> : null}
		{props.alerts.notice ? <AdminNotice notice={props.alerts.notice} /> : null}
		<fieldset className={styles.editorGrid} disabled={props.editor.locked}>
			<div className={styles.editorMain}>
				<EditorBasicsPanel editor={props.editor} />
				<EditorBodyPanel editor={props.editor} />
			</div>
			<aside
				className={styles.editorSidebar}
				aria-label={CMS_MESSAGE.EDITOR_SIDEBAR.SETTINGS_LABEL}
			>
				<PublishingPanel editor={props.editor} categories={props.categories} />
				<ThumbnailPanel editor={props.editor} />
				<SearchAppearancePanel editor={props.editor} />
				{props.editor.state.article ? (
					<ArticleActionsPanel editor={props.editor} />
				) : null}
			</aside>
		</fieldset>
	</>
);
