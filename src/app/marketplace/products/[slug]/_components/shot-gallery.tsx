"use client";

import { A, O } from "@mobily/ts-belt";
import Image from "next/image";
import type { FC, MouseEvent, ReactElement } from "react";
import { cn } from "@/lib/utils";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { IMAGE_LOADING, SHOT_SIZES } from "../_constants/product";
import { useShotGallery } from "../_hooks/use-shot-gallery";
import type { TProductShot } from "../_utils/shots";
import styles from "./gallery.module.css";
import { ShotLightbox } from "./shot-lightbox";

export type TShotGalleryProps = {
	shots: readonly [TProductShot, ...TProductShot[]];
};

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;

export const ShotGallery: FC<TShotGalleryProps> = (props): ReactElement => {
	const count = A.length(props.shots);
	const gallery = useShotGallery(count);
	const shot = O.getWithDefault(
		A.get(props.shots, gallery.active),
		props.shots[0],
	);
	return (
		<section className={styles.gallery} aria-label={PRODUCT.GALLERY_LABEL}>
			<button
				type="button"
				className={styles.primary}
				onClick={(event: MouseEvent<HTMLButtonElement>): void =>
					gallery.open(gallery.active, event.currentTarget)
				}
			>
				<Image
					key={shot.src}
					src={shot.src}
					alt={shot.alt}
					width={shot.width}
					height={shot.height}
					sizes={SHOT_SIZES.PRIMARY}
					className={styles.primaryImage}
					{...(gallery.active === 0 ? { preload: true } : {})}
					unoptimized
				/>
				<span className="sr-only">
					{PRODUCT.GALLERY_OPEN(gallery.active + 1, count)}
				</span>
				{count > 1 && (
					<span className={styles.counter} aria-hidden="true">
						{PRODUCT.SHOT_POSITION(gallery.active + 1, count)}
					</span>
				)}
				<span className={styles.zoomIcon} aria-hidden="true" />
			</button>
			{shot.caption !== null && (
				<p className={styles.caption}>{shot.caption}</p>
			)}
			{count > 1 && (
				<ul className={styles.strip} aria-label={PRODUCT.GALLERY_THUMBNAILS}>
					{A.mapWithIndex(
						props.shots,
						(index: number, entry: TProductShot): ReactElement => (
							<li key={entry.src}>
								<button
									type="button"
									className={cn(
										styles.thumb,
										index === gallery.active && styles.thumbActive,
									)}
									aria-label={PRODUCT.GALLERY_SHOW(index + 1, count)}
									aria-pressed={index === gallery.active}
									onClick={(): void => gallery.select(index)}
								>
									<Image
										src={entry.src}
										alt=""
										width={entry.width}
										height={entry.height}
										sizes={SHOT_SIZES.THUMBNAIL}
										loading={IMAGE_LOADING.LAZY}
										className={styles.thumbImage}
										unoptimized
									/>
								</button>
							</li>
						),
					)}
				</ul>
			)}
			<ShotLightbox shots={props.shots} gallery={gallery} />
		</section>
	);
};
