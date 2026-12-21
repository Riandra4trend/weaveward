"use client";

import { type FC, type ReactElement, useId } from "react";
import styles from "../../marketplace-admin.module.css";
import type { TUploadControl } from "../_hooks/use-file-upload";
import local from "./media-panels.module.css";

type TMediaFileButtonProps = {
	label: string;
	accept: string;
	describedBy?: string;
	upload: TUploadControl;
};

export const MediaFileButton: FC<TMediaFileButtonProps> = (
	props,
): ReactElement => {
	const inputId = useId();
	return (
		<span className={local.filePicker}>
			<input
				id={inputId}
				type="file"
				accept={props.accept}
				className={`${styles.srOnly} ${local.fileInput}`}
				aria-describedby={props.describedBy}
				disabled={props.upload.busy}
				onChange={props.upload.onInputChange}
			/>
			<label
				htmlFor={inputId}
				className={`${styles.buttonSecondary} ${local.fileButton}`}
			>
				{props.label}
			</label>
		</span>
	);
};
