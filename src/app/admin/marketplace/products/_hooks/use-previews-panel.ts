"use client";

import { A, S } from "@mobily/ts-belt";
import { useEffect, useId, useRef } from "react";
import type { TProductPreview } from "@/lib/marketplace";
import type { TDeviceCapture } from "@/lib/marketplace/constants";
import { MEDIA_ID_SEPARATOR } from "../_utils/media-constants";
import {
	focusSoon,
	isPreviewableSrc,
	readImageSize,
} from "../_utils/media-image";
import { moveItem, removeItem, replaceItem } from "../_utils/media-list";
import {
	emptyPreview,
	PREVIEW_FIELD,
	type TPreviewField,
	withCapture,
	withField,
} from "../_utils/media-preview";

export type TPreviewsPanelInput = {
	productId: string;
	value: TProductPreview[];
	onChange: (next: TProductPreview[]) => void;
};

export type TPreviewsPanel = {
	headingId: string;
	productId: string;
	pageId: (index: number) => string;
	fieldId: (index: number, field: string) => string;
	add: () => void;
	move: (index: number, offset: number) => void;
	remove: (index: number) => void;
	setField: (index: number, field: TPreviewField, value: string) => void;
	setCaptureSrc: (index: number, device: TDeviceCapture, src: string) => void;
	measureCapture: (index: number, device: TDeviceCapture) => void;
	applyCaptureSrc: (index: number, device: TDeviceCapture, src: string) => void;
};

const PAGE = "page";

export const usePreviewsPanel = (
	input: TPreviewsPanelInput,
): TPreviewsPanel => {
	const baseId = useId();
	const headingId = useId();
	const latest = useRef(input.value);
	useEffect((): void => {
		latest.current = input.value;
	});
	const fieldId = (index: number, field: string): string =>
		A.join([baseId, String(index), field], MEDIA_ID_SEPARATOR);
	const pageId = (index: number): string => fieldId(index, PAGE);

	const emit = (next: TProductPreview[]): void => {
		latest.current = next;
		input.onChange(next);
	};
	const update = (
		index: number,
		change: (preview: TProductPreview) => TProductPreview,
	): void => {
		const current = A.get(latest.current, index);
		if (current) {
			emit(replaceItem(latest.current, index, change(current)));
		}
	};
	const setCaptureSrc = (
		index: number,
		device: TDeviceCapture,
		src: string,
	): void =>
		update(
			index,
			(preview: TProductPreview): TProductPreview =>
				withCapture(preview, device, { src, width: 0, height: 0 }),
		);
	const measure = async (
		index: number,
		device: TDeviceCapture,
	): Promise<void> => {
		const src = A.get(latest.current, index)?.[device].src ?? "";
		if (!isPreviewableSrc(S.trim(src))) {
			return;
		}
		const size = await readImageSize(S.trim(src));
		update(
			index,
			(preview: TProductPreview): TProductPreview =>
				preview[device].src === src
					? withCapture(preview, device, {
							src,
							width: size?.width ?? 0,
							height: size?.height ?? 0,
						})
					: preview,
		);
	};

	return {
		headingId,
		productId: input.productId,
		pageId,
		fieldId,
		add: (): void => {
			focusSoon(fieldId(A.length(latest.current), PREVIEW_FIELD.KEY));
			emit([...latest.current, emptyPreview()]);
		},
		move: (index: number, offset: number): void => {
			emit(moveItem(latest.current, index, offset));
			focusSoon(pageId(index + offset));
		},
		remove: (index: number): void => {
			emit(removeItem(latest.current, index));
			focusSoon(headingId);
		},
		setField: (index: number, field: TPreviewField, value: string): void =>
			update(
				index,
				(preview: TProductPreview): TProductPreview =>
					withField(preview, field, value),
			),
		setCaptureSrc,
		measureCapture: (index: number, device: TDeviceCapture): void => {
			const capture = A.get(latest.current, index)?.[device];
			if (capture && capture.width === 0) {
				void measure(index, device);
			}
		},
		applyCaptureSrc: (
			index: number,
			device: TDeviceCapture,
			src: string,
		): void => {
			setCaptureSrc(index, device, src);
			void measure(index, device);
		},
	};
};
