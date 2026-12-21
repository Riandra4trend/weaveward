"use client";

import Link from "next/link";
import type { FC, ReactElement } from "react";
import { CMS_MESSAGE, MARKETPLACE_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import styles from "../admin.module.css";
import type { TEditorNavigation } from "../_hooks/use-editor-navigation";

export type TWorkspaceTopBarProps = {
	editing: boolean;
};

export type TWorkspaceMobileNavProps = {
	busy: boolean;
	navigation: TEditorNavigation;
};

const NEW_TAB = "_blank";
const EXTERNAL_REL = "noopener noreferrer";

export const WorkspaceTopBar: FC<TWorkspaceTopBarProps> = (
	props,
): ReactElement => (
	<header className={styles.workspaceBar}>
		<span>
			{CMS_MESSAGE.WORKSPACE.BREADCRUMB}
			<strong>
				{props.editing
					? CMS_MESSAGE.WORKSPACE.BREADCRUMB_EDITOR
					: CMS_MESSAGE.WORKSPACE.BREADCRUMB_LIBRARY}
			</strong>
		</span>
		<div>
			<Link href={ROUTE.ARTICLES} target={NEW_TAB} rel={EXTERNAL_REL}>
				{CMS_MESSAGE.WORKSPACE.VIEW_BLOG}
			</Link>
			<span
				className={styles.avatar}
				role="img"
				aria-label={CMS_MESSAGE.WORKSPACE.AVATAR_LABEL}
			>
				{CMS_MESSAGE.WORKSPACE.AVATAR}
			</span>
		</div>
	</header>
);

export const WorkspaceMobileNav: FC<TWorkspaceMobileNavProps> = (
	props,
): ReactElement => (
	<div className={styles.mobileNav}>
		<button
			type="button"
			disabled={props.busy}
			onClick={props.navigation.openLibrary}
		>
			{CMS_MESSAGE.WORKSPACE.ARTICLES}
		</button>
		<Link href={ROUTE.ADMIN_MARKETPLACE}>
			{MARKETPLACE_MESSAGE.ADMIN.WORKSPACE_LINK}
		</Link>
		<button
			type="button"
			disabled={props.busy}
			onClick={props.navigation.signOut}
		>
			{CMS_MESSAGE.WORKSPACE.SIGN_OUT}
		</button>
	</div>
);
