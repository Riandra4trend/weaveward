import type { ChangeEvent, RefObject } from "react";
import { CMS_API_ROUTE } from "@/lib/cms/api-route";
import {
	CMS_MEDIA_FIELD,
	isCmsMediaMime,
	MAX_MEDIA_BYTES,
} from "@/lib/cms/constants";
import type { TCmsUpload } from "@/lib/cms/types";
import { CMS_MESSAGE } from "@/messages";
import { REQUEST_METHOD } from "../_constants/request";
import { requestCms } from "../_utils/workspace-request";
import type { TEditorDeps } from "./editor-deps";

export type TThumbnailUpload = {
	upload: (event: ChangeEvent<HTMLInputElement>) => Promise<void>;
	chooseFile: () => void;
};

const acceptedImage = (file: File): boolean =>
	file.size <= MAX_MEDIA_BYTES && isCmsMediaMime(file.type);

const sendUpload = async (file: File): Promise<TCmsUpload> => {
	const data = new FormData();
	data.set(CMS_MEDIA_FIELD, file);
	return requestCms<TCmsUpload>(CMS_API_ROUTE.MEDIA, {
		method: REQUEST_METHOD.POST,
		body: data,
	});
};

export const useThumbnailUpload = (
	deps: TEditorDeps,
	fileRef: RefObject<HTMLInputElement | null>,
): TThumbnailUpload => {
	const upload = async (
		event: ChangeEvent<HTMLInputElement>,
	): Promise<void> => {
		const input = event.target;
		const file = input.files?.[0];
		if (!file) {
			return;
		}
		if (!acceptedImage(file)) {
			deps.alerts.warn(CMS_MESSAGE.EDITOR.UPLOAD_INVALID);
			input.value = "";
			return;
		}
		deps.setUploading(true);
		deps.alerts.clearError();
		const uploadingSelection = deps.selected;
		try {
			const result = await sendUpload(file);
			if (deps.refs.active.current === uploadingSelection) {
				deps.edit({ thumbnail: result.url });
			}
		} catch (cause) {
			if (deps.refs.active.current === uploadingSelection) {
				deps.alerts.fail(cause, CMS_MESSAGE.EDITOR.UPLOAD_FAILED);
			}
		} finally {
			deps.setUploading(false);
			input.value = "";
		}
	};
	return {
		upload,
		chooseFile: (): void => fileRef.current?.click(),
	};
};
