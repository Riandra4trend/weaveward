"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { ActionFeedback } from "../../_components/action-feedback";
import { fillTemplate } from "../../_utils/format";
import styles from "../../marketplace-admin.module.css";
import type { TUploadControl } from "../_hooks/use-file-upload";
import { MEDIA_MESSAGE, MEDIA_PROGRESS_MAX } from "../_utils/media-constants";
import local from "./media-panels.module.css";

type TMediaUploadStatusProps = {
	upload: TUploadControl;
};

export const MediaUploadStatus: FC<TMediaUploadStatusProps> = (
	props,
): ReactElement => (
	<div className={local.progressRow}>
		{props.upload.busy ? (
			<>
				<progress
					className={styles.progress}
					max={MEDIA_PROGRESS_MAX}
					value={props.upload.progress}
					aria-label={MEDIA_MESSAGE.UPLOAD_PROGRESS}
				/>
				<span className={styles.muted}>
					{fillTemplate(MARKETPLACE_MESSAGE.ADMIN.UPLOADING, {
						percent: props.upload.progress,
					})}
				</span>
			</>
		) : null}
		<ActionFeedback error={props.upload.error} success={props.upload.success} />
	</div>
);
