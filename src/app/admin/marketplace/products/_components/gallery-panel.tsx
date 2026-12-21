"use client";

import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TProductGalleryImage } from "@/lib/marketplace";
import { EmptyState } from "../../_components/empty-state";
import styles from "../../marketplace-admin.module.css";
import { useGalleryPanel } from "../_hooks/use-gallery-panel";
import { MEDIA_IMAGE_ACCEPT, MEDIA_MESSAGE } from "../_utils/media-constants";
import { MEDIA_IMAGE_HINT } from "../_utils/media-files";
import { MediaDropZone } from "./media-drop-zone";
import { MediaGalleryItem } from "./media-gallery-item";
import local from "./media-panels.module.css";

type TGalleryPanelProps = {
	productId: string;
	value: TProductGalleryImage[];
	onChange: (next: TProductGalleryImage[]) => void;
};

export const GalleryPanel: FC<TGalleryPanelProps> = (props): ReactElement => {
	const gallery = useGalleryPanel(props);
	const count = A.length(props.value);
	return (
		<section className={styles.panel} aria-labelledby={gallery.headingId}>
			<h2 id={gallery.headingId} className={styles.panelTitle} tabIndex={-1}>
				{MEDIA_MESSAGE.GALLERY_TITLE}
			</h2>
			<p className={styles.panelLead}>
				{MEDIA_MESSAGE.GALLERY_LEAD} {MEDIA_MESSAGE.SAVE_REMINDER}
			</p>
			<div className={styles.stack}>
				{count === 0 ? (
					<EmptyState
						title={MEDIA_MESSAGE.GALLERY_EMPTY_TITLE}
						description={MEDIA_MESSAGE.GALLERY_EMPTY_DESCRIPTION}
					/>
				) : (
					<ol className={local.list} aria-label={MEDIA_MESSAGE.GALLERY_LIST}>
						{A.mapWithIndex(
							props.value,
							(index: number, image: TProductGalleryImage): ReactElement => (
								<MediaGalleryItem
									key={index}
									image={image}
									index={index}
									count={count}
									gallery={gallery}
								/>
							),
						)}
					</ol>
				)}
				<MediaDropZone
					title={MEDIA_MESSAGE.GALLERY_DROP_LABEL}
					hint={MEDIA_IMAGE_HINT}
					buttonLabel={MEDIA_MESSAGE.CHOOSE_IMAGE}
					accept={MEDIA_IMAGE_ACCEPT}
					upload={gallery.upload}
				/>
			</div>
		</section>
	);
};
