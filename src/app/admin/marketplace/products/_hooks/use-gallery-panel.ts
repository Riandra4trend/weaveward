"use client";

import { A, S } from "@mobily/ts-belt";
import { useEffect, useId, useRef } from "react";
import type { TProductGalleryImage } from "@/lib/marketplace";
import { ADMIN_UPLOAD_KIND } from "@/lib/marketplace/admin/constants";
import { MEDIA_ID_SEPARATOR } from "../_utils/media-constants";
import { focusSoon } from "../_utils/media-image";
import { moveItem, removeItem, replaceItem } from "../_utils/media-list";
import type { TUploadControl } from "./use-file-upload";
import { useImageUpload } from "./use-image-upload";

export type TGalleryPanelInput = {
	productId: string;
	value: TProductGalleryImage[];
	onChange: (next: TProductGalleryImage[]) => void;
};

export type TGalleryPanel = {
	headingId: string;
	upload: TUploadControl;
	itemId: (index: number) => string;
	altId: (index: number) => string;
	altHintId: (index: number) => string;
	captionId: (index: number) => string;
	setAlt: (index: number, alt: string) => void;
	setCaption: (index: number, caption: string) => void;
	move: (index: number, offset: number) => void;
	remove: (index: number) => void;
};

const ITEM = "item";
const ALT = "alt";
const ALT_HINT = "alt-hint";
const CAPTION = "caption";

export const useGalleryPanel = (input: TGalleryPanelInput): TGalleryPanel => {
	const baseId = useId();
	const headingId = useId();
	const latest = useRef(input.value);
	useEffect((): void => {
		latest.current = input.value;
	});
	const idOf =
		(part: string): ((index: number) => string) =>
		(index: number): string =>
			A.join([baseId, part, String(index)], MEDIA_ID_SEPARATOR);
	const altId = idOf(ALT);
	const itemId = idOf(ITEM);

	const emit = (next: TProductGalleryImage[]): void => {
		latest.current = next;
		input.onChange(next);
	};
	const patch = (index: number, image: Partial<TProductGalleryImage>): void => {
		const current = A.get(latest.current, index);
		if (current) {
			emit(replaceItem(latest.current, index, { ...current, ...image }));
		}
	};
	const upload = useImageUpload({
		productId: input.productId,
		kind: ADMIN_UPLOAD_KIND.GALLERY,
		onUploaded: (url: string): void => {
			focusSoon(altId(A.length(latest.current)));
			emit([...latest.current, { src: url, alt: "", caption: undefined }]);
		},
	});

	return {
		headingId,
		upload,
		itemId,
		altId,
		altHintId: idOf(ALT_HINT),
		captionId: idOf(CAPTION),
		setAlt: (index: number, alt: string): void => patch(index, { alt }),
		setCaption: (index: number, caption: string): void =>
			patch(index, { caption: S.isEmpty(caption) ? undefined : caption }),
		move: (index: number, offset: number): void => {
			emit(moveItem(latest.current, index, offset));
			focusSoon(itemId(index + offset));
		},
		remove: (index: number): void => {
			emit(removeItem(latest.current, index));
			focusSoon(headingId);
		},
	};
};
