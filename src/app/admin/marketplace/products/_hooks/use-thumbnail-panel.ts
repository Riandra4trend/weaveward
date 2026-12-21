"use client";

import { S } from "@mobily/ts-belt";
import { type ChangeEvent, useId } from "react";
import { ADMIN_UPLOAD_KIND } from "@/lib/marketplace/admin/constants";
import { focusSoon, isPreviewableSrc } from "../_utils/media-image";
import type { TUploadControl } from "./use-file-upload";
import { useImageUpload } from "./use-image-upload";

export type TThumbnailPanelInput = {
	productId: string;
	value: string | null;
	onChange: (next: string | null) => void;
};

export type TThumbnailPanel = {
	headingId: string;
	srcId: string;
	hintId: string;
	src: string;
	previewable: boolean;
	upload: TUploadControl;
	onSrcChange: (event: ChangeEvent<HTMLInputElement>) => void;
	remove: () => void;
};

export const useThumbnailPanel = (
	input: TThumbnailPanelInput,
): TThumbnailPanel => {
	const headingId = useId();
	const srcId = useId();
	const hintId = useId();
	const src = input.value ?? "";
	const upload = useImageUpload({
		productId: input.productId,
		kind: ADMIN_UPLOAD_KIND.THUMBNAIL,
		onUploaded: input.onChange,
	});
	return {
		headingId,
		srcId,
		hintId,
		src,
		previewable: isPreviewableSrc(src),
		upload,
		onSrcChange: (event: ChangeEvent<HTMLInputElement>): void =>
			input.onChange(
				S.isEmpty(S.trim(event.target.value)) ? null : event.target.value,
			),
		remove: (): void => {
			input.onChange(null);
			focusSoon(srcId);
		},
	};
};
