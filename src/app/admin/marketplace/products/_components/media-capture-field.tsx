"use client";

import Image from "next/image";
import type { FC, ReactElement } from "react";
import type { TProductDeviceCapture } from "@/lib/marketplace";
import { ADMIN_UPLOAD_KIND } from "@/lib/marketplace/admin/constants";
import type { TDeviceCapture } from "@/lib/marketplace/constants";
import { fillTemplate } from "../../_utils/format";
import styles from "../../marketplace-admin.module.css";
import { useImageUpload } from "../_hooks/use-image-upload";
import type { TPreviewsPanel } from "../_hooks/use-previews-panel";
import {
	MEDIA_ID_SEPARATOR,
	MEDIA_IMAGE_ACCEPT,
	MEDIA_MESSAGE,
} from "../_utils/media-constants";
import { isPreviewableSrc } from "../_utils/media-image";
import { deviceLabel } from "../_utils/media-preview";
import { MediaFileButton } from "./media-file-button";
import local from "./media-panels.module.css";
import { MediaUploadStatus } from "./media-upload-status";

type TMediaCaptureFieldProps = {
	index: number;
	pageName: string;
	device: TDeviceCapture;
	capture: TProductDeviceCapture;
	previews: TPreviewsPanel;
};

const HINT = "hint";

export const MediaCaptureField: FC<TMediaCaptureFieldProps> = (
	props,
): ReactElement => {
	const previews = props.previews;
	const device = deviceLabel(props.device);
	const srcId = previews.fieldId(props.index, props.device);
	const hintId = previews.fieldId(
		props.index,
		`${props.device}${MEDIA_ID_SEPARATOR}${HINT}`,
	);
	const upload = useImageUpload({
		productId: previews.productId,
		kind: ADMIN_UPLOAD_KIND.CAPTURE,
		onUploaded: (url: string): void =>
			previews.applyCaptureSrc(props.index, props.device, url),
	});
	const measured =
		props.capture.width > 0 &&
		props.capture.height > 0 &&
		isPreviewableSrc(props.capture.src);
	return (
		<div className={local.capture}>
			<label htmlFor={srcId} className={styles.label}>
				{fillTemplate(MEDIA_MESSAGE.CAPTURE_SRC_LABEL, { device })}
			</label>
			<input
				id={srcId}
				type="text"
				inputMode="url"
				className={`${styles.input} ${styles.mono}`}
				value={props.capture.src}
				aria-describedby={hintId}
				onChange={(event): void =>
					previews.setCaptureSrc(props.index, props.device, event.target.value)
				}
				onBlur={(): void => previews.measureCapture(props.index, props.device)}
			/>
			<p id={hintId} className={styles.hint}>
				{measured
					? fillTemplate(MEDIA_MESSAGE.CAPTURE_SIZE, {
							width: props.capture.width,
							height: props.capture.height,
						})
					: MEDIA_MESSAGE.CAPTURE_SIZE_UNKNOWN}
			</p>
			{measured ? (
				<Image
					src={props.capture.src}
					alt={fillTemplate(MEDIA_MESSAGE.CAPTURE_PREVIEW_ALT, {
						device,
						page: props.pageName,
					})}
					width={props.capture.width}
					height={props.capture.height}
					className={local.captureImage}
					unoptimized
				/>
			) : null}
			<MediaFileButton
				label={fillTemplate(MEDIA_MESSAGE.CAPTURE_UPLOAD, { device })}
				accept={MEDIA_IMAGE_ACCEPT}
				upload={upload}
			/>
			<MediaUploadStatus upload={upload} />
		</div>
	);
};
