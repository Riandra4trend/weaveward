"use client";

import { A } from "@mobily/ts-belt";
import Image from "next/image";
import type { FC, ReactElement } from "react";
import { CMS_MEDIA_MIMES } from "@/lib/cms/constants";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";
import {
	EDITOR_FIELD_ID,
	EDITOR_LIMIT,
	EDITOR_ROWS,
	THUMBNAIL_SIZES,
} from "../_constants/editor-dom";
import type { TArticleEditor } from "../_hooks/use-article-editor";

export type TThumbnailPanelProps = {
	editor: TArticleEditor;
};

const MIME_SEPARATOR = ",";

const ACCEPTED_IMAGES = A.join(CMS_MEDIA_MIMES, MIME_SEPARATOR);

export const ThumbnailPanel: FC<TThumbnailPanelProps> = (
	props,
): ReactElement => {
	const editor = props.editor;
	const form = editor.state.form;
	return (
		<section className={styles.panel}>
			<h2>{CMS_MESSAGE.EDITOR_SIDEBAR.THUMBNAIL}</h2>
			{form.thumbnail ? (
				<div className={styles.thumbnailPreview}>
					<Image
						src={form.thumbnail}
						alt={form.thumbnailAlt || CMS_MESSAGE.EDITOR_SIDEBAR.THUMBNAIL_ALT}
						fill
						sizes={THUMBNAIL_SIZES}
						unoptimized
					/>
				</div>
			) : (
				<div className={styles.thumbnailEmpty}>
					<span aria-hidden="true">
						{CMS_MESSAGE.EDITOR_SIDEBAR.THUMBNAIL_ICON}
					</span>
					<p>{CMS_MESSAGE.EDITOR_SIDEBAR.THUMBNAIL_EMPTY}</p>
				</div>
			)}
			<input
				ref={editor.elements.file}
				type="file"
				hidden
				accept={ACCEPTED_IMAGES}
				onChange={editor.thumbnail.upload}
				tabIndex={-1}
			/>
			<button
				type="button"
				className={styles.secondaryButton}
				disabled={editor.uploading}
				onClick={editor.thumbnail.chooseFile}
			>
				{editor.labels.upload}
			</button>
			<p className={styles.fieldHelp}>
				{CMS_MESSAGE.EDITOR_SIDEBAR.UPLOAD_HELP}
			</p>
			<label htmlFor={EDITOR_FIELD_ID.THUMBNAIL_ALT}>
				{CMS_MESSAGE.EDITOR_SIDEBAR.ALT_LABEL}
			</label>
			<textarea
				id={EDITOR_FIELD_ID.THUMBNAIL_ALT}
				value={form.thumbnailAlt}
				rows={EDITOR_ROWS.ALT}
				maxLength={EDITOR_LIMIT.ALT}
				placeholder={CMS_MESSAGE.EDITOR_SIDEBAR.ALT_PLACEHOLDER}
				onChange={(event): void =>
					editor.changes.edit({ thumbnailAlt: event.target.value })
				}
			/>
			{form.thumbnail ? (
				<button
					type="button"
					className={styles.textButton}
					onClick={editor.changes.removeImage}
				>
					{CMS_MESSAGE.EDITOR_SIDEBAR.REMOVE_IMAGE}
				</button>
			) : null}
		</section>
	);
};
