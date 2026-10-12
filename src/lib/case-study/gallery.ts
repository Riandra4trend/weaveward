import type { TGalleryImage } from "@/content/types";
import { WORK_MESSAGE } from "@/messages";
import { A, S } from "@mobily/ts-belt";

export type TGalleryDisplayImage = {
	src: string;
	alt: string;
	caption: string;
};

const SYNTHETIC_MARKER = "synthetic";

const needsSyntheticNote = (image: TGalleryImage): boolean =>
	S.includes(image.src, SYNTHETIC_MARKER) &&
	!S.includes(S.toLowerCase(image.caption ?? ""), SYNTHETIC_MARKER);

const displayCaption = (image: TGalleryImage): string => {
	const caption = image.caption || image.alt;
	return needsSyntheticNote(image)
		? `${caption}${WORK_MESSAGE.GALLERY_SYNTHETIC_NOTE}`
		: caption;
};

export const galleryDisplayImages = (
	images: readonly TGalleryImage[],
): readonly TGalleryDisplayImage[] =>
	A.map(
		images,
		(image: TGalleryImage): TGalleryDisplayImage => ({
			src: image.src,
			alt: image.alt,
			caption: displayCaption(image),
		}),
	);
