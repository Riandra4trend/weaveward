"use client";

import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TProductPreview } from "@/lib/marketplace";
import { EmptyState } from "../../_components/empty-state";
import styles from "../../marketplace-admin.module.css";
import { usePreviewsPanel } from "../_hooks/use-previews-panel";
import { MEDIA_MESSAGE } from "../_utils/media-constants";
import { MEDIA_IMAGE_HINT } from "../_utils/media-files";
import local from "./media-panels.module.css";
import { MediaPreviewPage } from "./media-preview-page";

type TPreviewsPanelProps = {
	productId: string;
	value: TProductPreview[];
	onChange: (next: TProductPreview[]) => void;
};

export const PreviewsPanel: FC<TPreviewsPanelProps> = (props): ReactElement => {
	const previews = usePreviewsPanel(props);
	const count = A.length(props.value);
	return (
		<section className={styles.panel} aria-labelledby={previews.headingId}>
			<div className={styles.panelHead}>
				<div>
					<h2
						id={previews.headingId}
						className={styles.panelTitle}
						tabIndex={-1}
					>
						{MEDIA_MESSAGE.PREVIEWS_TITLE}
					</h2>
					<p className={styles.hint}>
						{MEDIA_MESSAGE.PREVIEWS_LEAD} {MEDIA_IMAGE_HINT}{" "}
						{MEDIA_MESSAGE.SAVE_REMINDER}
					</p>
				</div>
				<button
					type="button"
					className={styles.buttonSecondary}
					onClick={previews.add}
				>
					{MEDIA_MESSAGE.ADD_PAGE}
				</button>
			</div>
			{count === 0 ? (
				<EmptyState
					title={MEDIA_MESSAGE.PREVIEWS_EMPTY_TITLE}
					description={MEDIA_MESSAGE.PREVIEWS_EMPTY_DESCRIPTION}
				/>
			) : (
				<ol className={local.list} aria-label={MEDIA_MESSAGE.PREVIEWS_TITLE}>
					{A.mapWithIndex(
						props.value,
						(index: number, preview: TProductPreview): ReactElement => (
							<MediaPreviewPage
								key={index}
								preview={preview}
								index={index}
								count={count}
								previews={previews}
							/>
						),
					)}
				</ol>
			)}
		</section>
	);
};
