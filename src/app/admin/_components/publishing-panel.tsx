"use client";

import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { services } from "@/content/services";
import type { TService } from "@/content/types";
import { CMS_ARTICLE_STATUS } from "@/lib/cms/constants";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";
import { EDITOR_FIELD_ID, EDITOR_LIMIT } from "../_constants/editor-dom";
import type { TArticleEditor } from "../_hooks/use-article-editor";
import { StatusBadge } from "./status-badge";

export type TPublishingPanelProps = {
	editor: TArticleEditor;
	categories: readonly string[];
};

export const PublishingPanel: FC<TPublishingPanelProps> = (
	props,
): ReactElement => {
	const editor = props.editor;
	const form = editor.state.form;
	return (
		<section className={styles.panel}>
			<div className={styles.panelHeading}>
				<h2>{CMS_MESSAGE.EDITOR_SIDEBAR.PUBLISHING}</h2>
				<StatusBadge
					status={editor.state.article?.status ?? CMS_ARTICLE_STATUS.DRAFT}
				/>
			</div>
			<p className={styles.help}>{editor.labels.publishingHelp}</p>
			<label htmlFor={EDITOR_FIELD_ID.CATEGORY}>
				{CMS_MESSAGE.EDITOR_SIDEBAR.CATEGORY_LABEL}
			</label>
			<input
				id={EDITOR_FIELD_ID.CATEGORY}
				list={EDITOR_FIELD_ID.CATEGORIES}
				value={form.category}
				maxLength={EDITOR_LIMIT.CATEGORY}
				onChange={(event): void =>
					editor.changes.edit({ category: event.target.value })
				}
			/>
			<datalist id={EDITOR_FIELD_ID.CATEGORIES}>
				{A.map(
					props.categories,
					(category): ReactElement => (
						<option key={category} value={category} />
					),
				)}
			</datalist>
			<label htmlFor={EDITOR_FIELD_ID.SERVICE}>
				{CMS_MESSAGE.EDITOR_SIDEBAR.SERVICE_LABEL}
			</label>
			<select
				id={EDITOR_FIELD_ID.SERVICE}
				value={form.service}
				onChange={(event): void =>
					editor.changes.edit({ service: event.target.value })
				}
			>
				{A.map(
					services,
					(service: TService): ReactElement => (
						<option key={service.slug} value={service.slug}>
							{service.name}
						</option>
					),
				)}
			</select>
			<label htmlFor={EDITOR_FIELD_ID.TAGS}>
				{CMS_MESSAGE.EDITOR_SIDEBAR.TAGS_LABEL}
			</label>
			<input
				id={EDITOR_FIELD_ID.TAGS}
				value={editor.state.tagText}
				placeholder={CMS_MESSAGE.EDITOR_SIDEBAR.TAGS_PLACEHOLDER}
				onChange={(event): void =>
					editor.changes.changeTags(event.target.value)
				}
			/>
			<p className={styles.fieldHelp}>{CMS_MESSAGE.EDITOR_SIDEBAR.TAGS_HELP}</p>
		</section>
	);
};
