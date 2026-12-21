"use client";

import Link from "next/link";
import type { FC, ReactElement } from "react";
import { CMS_MESSAGE, MARKETPLACE_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import styles from "../admin.module.css";
import type { TEditorNavigation } from "../_hooks/use-editor-navigation";
import { Wordmark } from "./wordmark";

export type TWorkspaceSideNavProps = {
	busy: boolean;
	navigation: TEditorNavigation;
};

const NEW_TAB = "_blank";
const EXTERNAL_REL = "noopener noreferrer";

export const WorkspaceSideNav: FC<TWorkspaceSideNavProps> = (
	props,
): ReactElement => (
	<aside className={styles.sideNav}>
		<Wordmark disabled={props.busy} onClick={props.navigation.guardHomeLink} />
		<p className={styles.sideLabel}>{CMS_MESSAGE.WORKSPACE.SIDE_LABEL}</p>
		<button
			type="button"
			disabled={props.busy}
			className={styles.navActive}
			onClick={props.navigation.openLibrary}
		>
			<span aria-hidden="true">{CMS_MESSAGE.WORKSPACE.ARTICLES_ICON}</span>{" "}
			{CMS_MESSAGE.WORKSPACE.ARTICLES}
		</button>
		<Link href={ROUTE.ADMIN_MARKETPLACE}>
			<span aria-hidden="true">
				{MARKETPLACE_MESSAGE.ADMIN.WORKSPACE_LINK_ICON}
			</span>{" "}
			{MARKETPLACE_MESSAGE.ADMIN.WORKSPACE_LINK}
		</Link>
		<Link href={ROUTE.ARTICLES} target={NEW_TAB} rel={EXTERNAL_REL}>
			<span aria-hidden="true">{CMS_MESSAGE.WORKSPACE.OPEN_WEBSITE_ICON}</span>{" "}
			{CMS_MESSAGE.WORKSPACE.OPEN_WEBSITE}
		</Link>
		<div className={styles.sideBottom}>
			<p>
				{CMS_MESSAGE.WORKSPACE.MOTTO_FIRST}
				<br />
				{CMS_MESSAGE.WORKSPACE.MOTTO_SECOND}
			</p>
			<button
				type="button"
				disabled={props.busy}
				onClick={props.navigation.signOut}
			>
				{CMS_MESSAGE.WORKSPACE.SIGN_OUT}{" "}
				<span aria-hidden="true">{CMS_MESSAGE.SHARED.ARROW_RIGHT}</span>
			</button>
		</div>
	</aside>
);
