"use client";

import { S } from "@mobily/ts-belt";
import Image from "next/image";
import type { FC, ReactElement } from "react";
import type { TProductGalleryImage } from "@/lib/marketplace";
import { fillTemplate } from "../../_utils/format";
import styles from "../../marketplace-admin.module.css";
import type { TGalleryPanel } from "../_hooks/use-gallery-panel";
import { MEDIA_IMAGE_BOX, MEDIA_MESSAGE } from "../_utils/media-constants";
import { isPreviewableSrc } from "../_utils/media-image";
import { MediaOrderControls } from "./media-order-controls";
import local from "./media-panels.module.css";

type TMediaGalleryItemProps = {
	image: TProductGalleryImage;
	index: number;
	count: number;
	gallery: TGalleryPanel;
};

export const MediaGalleryItem: FC<TMediaGalleryItemProps> = (
	props,
): ReactElement => {
	const gallery = props.gallery;
	const name = fillTemplate(MEDIA_MESSAGE.GALLERY_ITEM, {
		index: props.index + 1,
		count: props.count,
	});
	const altMissing = S.isEmpty(S.trim(props.image.alt));
	return (
		<li
			id={gallery.itemId(props.index)}
			className={local.item}
			tabIndex={-1}
			aria-label={name}
		>
			{isPreviewableSrc(props.image.src) ? (
				<Image
					src={props.image.src}
					alt={props.image.alt}
					width={MEDIA_IMAGE_BOX.WIDTH}
					height={MEDIA_IMAGE_BOX.HEIGHT}
					className={local.preview}
					unoptimized
				/>
			) : (
				<p className={local.placeholder}>{props.image.src}</p>
			)}
			<div className={styles.stack}>
				<div className={local.itemHead}>
					<span className={local.itemTitle}>{name}</span>
					<MediaOrderControls
						name={name}
						index={props.index}
						count={props.count}
						onMove={gallery.move}
						onRemove={gallery.remove}
					/>
				</div>
				<p className={styles.mono}>
					<span className={styles.muted}>{MEDIA_MESSAGE.GALLERY_SRC} </span>
					{props.image.src}
				</p>
				<div className={styles.field}>
					<label htmlFor={gallery.altId(props.index)} className={styles.label}>
						{MEDIA_MESSAGE.ALT_LABEL}
					</label>
					<input
						id={gallery.altId(props.index)}
						type="text"
						className={styles.input}
						value={props.image.alt}
						aria-invalid={altMissing}
						aria-describedby={gallery.altHintId(props.index)}
						onChange={(event): void =>
							gallery.setAlt(props.index, event.target.value)
						}
					/>
					<p
						id={gallery.altHintId(props.index)}
						className={altMissing ? styles.fieldError : styles.hint}
					>
						{altMissing ? MEDIA_MESSAGE.ALT_MISSING : MEDIA_MESSAGE.ALT_HINT}
					</p>
				</div>
				<div className={styles.field}>
					<label
						htmlFor={gallery.captionId(props.index)}
						className={styles.label}
					>
						{MEDIA_MESSAGE.CAPTION_LABEL}
					</label>
					<input
						id={gallery.captionId(props.index)}
						type="text"
						className={styles.input}
						value={props.image.caption ?? ""}
						onChange={(event): void =>
							gallery.setCaption(props.index, event.target.value)
						}
					/>
				</div>
			</div>
		</li>
	);
};
