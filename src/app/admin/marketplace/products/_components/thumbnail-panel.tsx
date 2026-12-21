"use client";

import Image from "next/image";
import type { FC, ReactElement } from "react";
import styles from "../../marketplace-admin.module.css";
import { useThumbnailPanel } from "../_hooks/use-thumbnail-panel";
import {
	MEDIA_IMAGE_ACCEPT,
	MEDIA_IMAGE_BOX,
	MEDIA_MESSAGE,
} from "../_utils/media-constants";
import { MEDIA_IMAGE_HINT } from "../_utils/media-files";
import { MediaDropZone } from "./media-drop-zone";
import local from "./media-panels.module.css";

type TThumbnailPanelProps = {
	productId: string;
	value: string | null;
	onChange: (next: string | null) => void;
};

export const ThumbnailPanel: FC<TThumbnailPanelProps> = (
	props,
): ReactElement => {
	const panel = useThumbnailPanel(props);
	return (
		<section className={styles.panel} aria-labelledby={panel.headingId}>
			<h2 id={panel.headingId} className={styles.panelTitle}>
				{MEDIA_MESSAGE.THUMBNAIL_TITLE}
			</h2>
			<p className={styles.panelLead}>{MEDIA_MESSAGE.THUMBNAIL_LEAD}</p>
			<div className={local.thumbnail}>
				{panel.previewable ? (
					<Image
						src={panel.src}
						alt={MEDIA_MESSAGE.THUMBNAIL_PREVIEW_ALT}
						width={MEDIA_IMAGE_BOX.WIDTH}
						height={MEDIA_IMAGE_BOX.HEIGHT}
						className={local.preview}
						unoptimized
					/>
				) : (
					<p className={local.placeholder}>{MEDIA_MESSAGE.THUMBNAIL_EMPTY}</p>
				)}
				<div className={styles.stack}>
					<MediaDropZone
						title={MEDIA_MESSAGE.THUMBNAIL_DROP_LABEL}
						hint={MEDIA_IMAGE_HINT}
						buttonLabel={
							panel.previewable
								? MEDIA_MESSAGE.REPLACE_IMAGE
								: MEDIA_MESSAGE.CHOOSE_IMAGE
						}
						accept={MEDIA_IMAGE_ACCEPT}
						upload={panel.upload}
					/>
					<div className={styles.field}>
						<label htmlFor={panel.srcId} className={styles.label}>
							{MEDIA_MESSAGE.THUMBNAIL_SRC_LABEL}
						</label>
						<input
							id={panel.srcId}
							type="text"
							inputMode="url"
							className={`${styles.input} ${styles.mono}`}
							value={panel.src}
							onChange={panel.onSrcChange}
							aria-describedby={panel.hintId}
						/>
						<p id={panel.hintId} className={styles.hint}>
							{MEDIA_MESSAGE.THUMBNAIL_SRC_HINT} {MEDIA_MESSAGE.SAVE_REMINDER}
						</p>
					</div>
					{props.value === null ? null : (
						<div className={styles.actions}>
							<button
								type="button"
								className={styles.buttonDanger}
								onClick={panel.remove}
							>
								{MEDIA_MESSAGE.REMOVE_THUMBNAIL}
							</button>
						</div>
					)}
				</div>
			</div>
		</section>
	);
};
