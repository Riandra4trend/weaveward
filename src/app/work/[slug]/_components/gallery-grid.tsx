"use client";

import type { TGalleryDisplayImage } from "@/lib/case-study/gallery";
import { GALLERY_LAYOUT, type TGalleryLayout } from "@/lib/case-study/types";
import { cn } from "@/lib/utils";
import { WORK_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import Image from "next/image";
import type { FC, MouseEvent, ReactElement } from "react";
import { useLightbox } from "../_hooks/use-lightbox";
import styles from "./gallery.module.css";
import { Lightbox } from "./lightbox";

export type TGalleryGridProps = {
	images: readonly TGalleryDisplayImage[];
	layout: TGalleryLayout;
};

const THUMBNAIL_SIZES = "(max-width: 640px) 100vw, 400px";

const EXTERNAL_TARGET = "_blank";

const EXTERNAL_REL = "noopener noreferrer";

const DIALOG_POPUP = "dialog";

export const GalleryGrid: FC<TGalleryGridProps> = (props): ReactElement => {
	const lightbox = useLightbox(A.length(props.images));
	return (
		<>
			<ul
				className={cn(
					styles.grid,
					props.layout === GALLERY_LAYOUT.LANDSCAPE && styles.landscape,
				)}
			>
				{A.mapWithIndex(
					props.images,
					(index: number, image: TGalleryDisplayImage): ReactElement => (
						<li key={image.src} className={styles.item}>
							<figure className={styles.figure}>
								<button
									type="button"
									className={styles.thumb}
									aria-haspopup={DIALOG_POPUP}
									aria-label={WORK_MESSAGE.GALLERY_OPEN_LABEL(image.alt)}
									onClick={(event: MouseEvent<HTMLButtonElement>): void =>
										lightbox.open(index, event.currentTarget)
									}
								>
									<Image
										src={image.src}
										alt={image.alt}
										fill
										sizes={THUMBNAIL_SIZES}
										unoptimized
									/>
								</button>
								<figcaption className={styles.caption}>
									<span>{image.caption}</span>
									<a
										href={image.src}
										target={EXTERNAL_TARGET}
										rel={EXTERNAL_REL}
										className={styles.fullSize}
										aria-label={WORK_MESSAGE.VIEW_LARGER_LABEL(image.alt)}
									>
										{WORK_MESSAGE.VIEW_LARGER}
									</a>
								</figcaption>
							</figure>
						</li>
					),
				)}
			</ul>
			<Lightbox images={props.images} lightbox={lightbox} />
		</>
	);
};
