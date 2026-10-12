"use client";

import type { FC, ReactElement } from "react";
import styles from "../admin.module.css";
import { useAdminWorkspace } from "../_hooks/use-admin-workspace";
import { WorkspaceContent } from "./workspace-content";
import { WorkspaceSideNav } from "./workspace-side-nav";
import { WorkspaceMobileNav, WorkspaceTopBar } from "./workspace-top-bar";

export const AdminWorkspace: FC = (): ReactElement => {
	const workspace = useAdminWorkspace();
	return (
		<div className={styles.workspace}>
			<WorkspaceSideNav
				busy={workspace.editor.busy}
				navigation={workspace.editor.navigation}
			/>
			<div className={styles.workspaceMain}>
				<WorkspaceTopBar editing={Boolean(workspace.selected)} />
				<WorkspaceMobileNav
					busy={workspace.editor.busy}
					navigation={workspace.editor.navigation}
				/>
				<WorkspaceContent workspace={workspace} />
			</div>
		</div>
	);
};
