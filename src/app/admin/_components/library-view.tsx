"use client";

import type { FC, ReactElement } from "react";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";
import type { TEditorNavigation } from "../_hooks/use-editor-navigation";
import type { TLibraryFilters } from "../_hooks/use-library-filters";
import type { TWorkspaceAlerts } from "../_hooks/use-workspace-alerts";
import { AdminAlert, AdminNotice } from "./admin-alert";
import { ArticleList } from "./article-list";
import { LibraryPagination } from "./library-pagination";
import { LibraryStats } from "./library-stats";
import { LibraryToolbar } from "./library-toolbar";

export type TLibraryViewProps = {
	filters: TLibraryFilters;
	alerts: TWorkspaceAlerts;
	navigation: TEditorNavigation;
};

export const LibraryView: FC<TLibraryViewProps> = (props): ReactElement => (
	<>
		<div className={styles.pageHeading}>
			<div>
				<p className={styles.eyebrow}>{CMS_MESSAGE.LIBRARY.EYEBROW}</p>
				<h1>{CMS_MESSAGE.LIBRARY.TITLE}</h1>
				<p>{CMS_MESSAGE.LIBRARY.INTRO}</p>
			</div>
			<button
				type="button"
				className={styles.primaryButton}
				onClick={props.navigation.createArticle}
			>
				<span aria-hidden="true">{CMS_MESSAGE.LIBRARY.NEW_ICON}</span>{" "}
				{CMS_MESSAGE.LIBRARY.NEW_ARTICLE}
			</button>
		</div>
		<LibraryStats stats={props.filters.stats} />
		{props.alerts.notice ? <AdminNotice notice={props.alerts.notice} /> : null}
		{props.alerts.error ? <AdminAlert alert={props.alerts.error} /> : null}
		<section className={styles.libraryPanel}>
			<LibraryToolbar filters={props.filters} />
			<ArticleList
				articles={props.filters.visible}
				searching={Boolean(props.filters.search)}
				onOpen={props.navigation.openArticle}
				onCreate={props.navigation.createArticle}
			/>
			<LibraryPagination filters={props.filters} />
		</section>
	</>
);
