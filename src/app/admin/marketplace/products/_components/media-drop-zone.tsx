"use client";

import { type FC, type ReactElement, useId } from "react";
import styles from "../../marketplace-admin.module.css";
import type { TUploadControl } from "../_hooks/use-file-upload";
import { MediaFileButton } from "./media-file-button";
import local from "./media-panels.module.css";
import { MediaUploadStatus } from "./media-upload-status";

type TMediaDropZoneProps = {
	title: string;
	hint: string;
	buttonLabel: string;
	accept: string;
	upload: TUploadControl;
};

export const MediaDropZone: FC<TMediaDropZoneProps> = (props): ReactElement => {
	const hintId = useId();
	return (
		<fieldset
			aria-busy={props.upload.busy}
			className={`${styles.dropZone} ${local.zone} ${props.upload.dragging ? local.dragging : ""}`}
			onDragOver={props.upload.onDragOver}
			onDragLeave={props.upload.onDragLeave}
			onDrop={props.upload.onDrop}
		>
			<legend className={`${styles.label} ${local.zoneLegend}`}>
				{props.title}
			</legend>
			<p id={hintId} className={styles.hint}>
				{props.hint}
			</p>
			<MediaFileButton
				label={props.buttonLabel}
				accept={props.accept}
				describedBy={hintId}
				upload={props.upload}
			/>
			<MediaUploadStatus upload={props.upload} />
		</fieldset>
	);
};
