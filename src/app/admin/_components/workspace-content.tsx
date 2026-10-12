"use client";

import type { FC, ReactElement, ReactNode } from "react";
import { match } from "ts-pattern";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";
import { WORKSPACE_VIEW } from "../_constants/library";
import type { TAdminWorkspace } from "../_hooks/use-admin-workspace";
import { AlertMessage } from "./admin-alert";
import { EditorLoading, EditorView } from "./editor-view";
import { LibraryView } from "./library-view";

export type TWorkspaceContentProps = {
	workspace: TAdminWorkspace;
};

type TContentFrameProps = {
	children: ReactNode;
};

const ContentFrame: FC<TContentFrameProps> = (props): ReactElement => (
	<div className={styles.content}>{props.children}</div>
);

const WorkspaceOpening: FC<TWorkspaceContentProps> = (props): ReactElement => (
	<div className={styles.loading} role="status">
		{props.workspace.alerts.error ? (
			<p className={styles.error}>
				<AlertMessage alert={props.workspace.alerts.error} />
			</p>
		) : (
			CMS_MESSAGE.WORKSPACE.OPENING
		)}
	</div>
);

export const WorkspaceContent: FC<TWorkspaceContentProps> = (
	props,
): ReactElement => {
	const workspace = props.workspace;
	return match(workspace.view)
		.with(
			WORKSPACE_VIEW.OPENING,
			(): ReactElement => <WorkspaceOpening workspace={workspace} />,
		)
		.with(
			WORKSPACE_VIEW.LIBRARY,
			(): ReactElement => (
				<ContentFrame>
					<LibraryView
						filters={workspace.filters}
						alerts={workspace.alerts}
						navigation={workspace.editor.navigation}
					/>
				</ContentFrame>
			),
		)
		.with(
			WORKSPACE_VIEW.LOADING,
			(): ReactElement => (
				<ContentFrame>
					<EditorLoading editor={workspace.editor} alerts={workspace.alerts} />
				</ContentFrame>
			),
		)
		.with(
			WORKSPACE_VIEW.EDITOR,
			(): ReactElement => (
				<ContentFrame>
					<EditorView
						editor={workspace.editor}
						alerts={workspace.alerts}
						categories={workspace.categories}
					/>
				</ContentFrame>
			),
		)
		.exhaustive();
};
