"use client";

import type { TGalleryDisplayImage } from "@/lib/case-study/gallery";
import { WORK_MESSAGE } from "@/messages";
import { A, O } from "@mobily/ts-belt";
import Image from "next/image";
import type { FC, ReactElement } from "react";
import type { TLightbox } from "../_hooks/use-lightbox";
import styles from "./gallery.module.css";

export type TLightboxProps = {
	images: readonly TGalleryDisplayImage[];
	lightbox: TLightbox;
};

const FULL_WIDTH = "100vw";

export const Lightbox: FC<TLightboxProps> = (props): ReactElement => {
	const lightbox = props.lightbox;
	const position = lightbox.index ?? 0;
	const image =
		lightbox.index === undefined
			? undefined
			: O.toUndefined(A.get(props.images, position));
	const count = A.length(props.images);
	return (
		<dialog
			ref={lightbox.dialog}
			className={styles.lightbox}
			aria-label={WORK_MESSAGE.LIGHTBOX_LABEL}
			onClose={lightbox.onClose}
			onKeyDown={lightbox.onKeyDown}
			onClick={lightbox.onBackdropClick}
		>
			<button
				type="button"
				className={styles.close}
				onClick={lightbox.close}
				aria-label={WORK_MESSAGE.LIGHTBOX_CLOSE}
			>
				<span className={styles.closeIcon} aria-hidden />
			</button>
			{image !== undefined && (
				<figure className={styles.stage}>
					<div className={styles.frame}>
						<Image
							src={image.src}
							alt={image.alt}
							fill
							sizes={FULL_WIDTH}
							unoptimized
						/>
					</div>
					<figcaption className={styles.lightboxCaption}>
						<span>{image.caption}</span>
						<span className={styles.position}>
							{WORK_MESSAGE.LIGHTBOX_POSITION(position + 1, count)}
						</span>
					</figcaption>
				</figure>
			)}
			{count > 1 && (
				<>
					<button
						type="button"
						className={`${styles.step} ${styles.previous}`}
						onClick={lightbox.previous}
						aria-label={WORK_MESSAGE.LIGHTBOX_PREVIOUS}
					>
						<span className={styles.stepIcon} aria-hidden />
					</button>
					<button
						type="button"
						className={`${styles.step} ${styles.next}`}
						onClick={lightbox.next}
						aria-label={WORK_MESSAGE.LIGHTBOX_NEXT}
					>
						<span className={styles.stepIcon} aria-hidden />
					</button>
				</>
			)}
		</dialog>
	);
};
