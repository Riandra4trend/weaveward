import "server-only";

import type { TGalleryImage, TResult } from "@/content/types";
import { GALLERY_LAYOUT, type TGalleryLayout } from "@/lib/case-study/types";
import { WORK_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import { optionalText, records, text } from "./fields";
import { existingAsset } from "./manifest";

const galleryImage = (
	item: Record<string, unknown>,
): TGalleryImage | undefined => {
	const source = existingAsset(item.src);
	return source === undefined
		? undefined
		: {
				src: source,
				alt: text(item.alt, WORK_MESSAGE.GALLERY_IMAGE_ALT_FALLBACK),
				caption: optionalText(item.caption),
			};
};

export const galleryImages = (value: unknown): TGalleryImage[] => [
	...A.filterMap(records(value), galleryImage),
];

export const studyResults = (value: unknown): TResult[] => [
	...A.map(
		records(value),
		(item: Record<string, unknown>): TResult => ({
			value: text(item.value),
			label: text(item.label),
		}),
	),
];

export const galleryLayout = (value: unknown): TGalleryLayout =>
	value === GALLERY_LAYOUT.LANDSCAPE
		? GALLERY_LAYOUT.LANDSCAPE
		: GALLERY_LAYOUT.PORTRAIT;
