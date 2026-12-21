"use client";

import { A, O } from "@mobily/ts-belt";
import Image from "next/image";
import type { FC, ReactElement } from "react";
import { cn } from "@/lib/utils";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { SHOT_SIZES } from "../_constants/product";
import type { TShotGallery } from "../_hooks/use-shot-gallery";
import type { TProductShot } from "../_utils/shots";
import styles from "./gallery.module.css";

export type TShotLightboxProps = {
	shots: readonly TProductShot[];
	gallery: TShotGallery;
};

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;

export const ShotLightbox: FC<TShotLightboxProps> = (props): ReactElement => {
	const gallery = props.gallery;
	const position = gallery.viewing ?? 0;
	const shot =
		gallery.viewing === undefined
			? undefined
			: O.toUndefined(A.get(props.shots, position));
	const count = A.length(props.shots);
	return (
		<dialog
			ref={gallery.dialog}
			className={styles.lightbox}
			aria-label={PRODUCT.LIGHTBOX_LABEL}
			onClose={gallery.onClose}
			onKeyDown={gallery.onKeyDown}
			onClick={gallery.onBackdropClick}
		>
			<button
				type="button"
				className={styles.close}
				onClick={gallery.close}
				aria-label={PRODUCT.LIGHTBOX_CLOSE}
			>
				<span className={styles.closeIcon} aria-hidden="true" />
			</button>
			{shot !== undefined && (
				<figure className={styles.stage}>
					{shot.tall ? (
						<section
							className={cn(styles.frame, styles.frameTall)}
							aria-label={PRODUCT.SHOT_SCROLL_LABEL(shot.alt)}
							// biome-ignore lint/a11y/noNoninteractiveTabindex: a full page capture scrolls inside the viewer, so keyboard users need to focus it to scroll
							tabIndex={0}
						>
							<Image
								key={shot.src}
								src={shot.src}
								alt={shot.alt}
								width={shot.width}
								height={shot.height}
								sizes={SHOT_SIZES.LIGHTBOX}
								className={styles.tallImage}
								unoptimized
							/>
						</section>
					) : (
						<div className={styles.frame}>
							<Image
								key={shot.src}
								src={shot.src}
								alt={shot.alt}
								fill
								sizes={SHOT_SIZES.LIGHTBOX}
								className={styles.fitImage}
								unoptimized
							/>
						</div>
					)}
					<figcaption className={styles.lightboxCaption}>
						<span>{shot.caption}</span>
						<span className={styles.position}>
							{PRODUCT.SHOT_POSITION(position + 1, count)}
						</span>
					</figcaption>
				</figure>
			)}
			{count > 1 && (
				<>
					<button
						type="button"
						className={cn(styles.step, styles.previous)}
						onClick={gallery.previous}
						aria-label={PRODUCT.LIGHTBOX_PREVIOUS}
					>
						<span className={styles.stepIcon} aria-hidden="true" />
					</button>
					<button
						type="button"
						className={cn(styles.step, styles.next)}
						onClick={gallery.next}
						aria-label={PRODUCT.LIGHTBOX_NEXT}
					>
						<span className={styles.stepIcon} aria-hidden="true" />
					</button>
				</>
			)}
		</dialog>
	);
};
