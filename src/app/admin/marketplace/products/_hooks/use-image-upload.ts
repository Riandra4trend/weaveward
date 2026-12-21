"use client";

import { adminUploadApiPath } from "@/lib/marketplace/admin/api-route";
import type { TAdminImageKind } from "@/lib/marketplace/admin/constants";
import { MEDIA_MESSAGE } from "../_utils/media-constants";
import {
	imageFileProblem,
	type TImageUploadResponse,
} from "../_utils/media-files";
import { type TUploadControl, useFileUpload } from "./use-file-upload";

export type TImageUploadOptions = {
	productId: string;
	kind: TAdminImageKind;
	onUploaded: (url: string) => void;
};

export const useImageUpload = (options: TImageUploadOptions): TUploadControl =>
	useFileUpload<TImageUploadResponse>({
		pathFor: (file: File): string =>
			adminUploadApiPath(options.productId, options.kind, file.name),
		problemOf: imageFileProblem,
		onUploaded: (response: TImageUploadResponse): void =>
			options.onUploaded(response.image.url),
		success: MEDIA_MESSAGE.IMAGE_UPLOADED,
	});
