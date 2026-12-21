"use client";

import { useRouter } from "next/navigation";
import { type ChangeEvent, type DragEvent, useState } from "react";
import { HTTP_STATUS } from "@/shared/http";
import { ROUTE } from "@/shared/routes";
import {
	alertFrom,
	alertOf,
	type TAdminAlert,
} from "../../../_utils/admin-alert";
import { ECmsRequestError } from "../../../_utils/cms-request-error";
import { uploadAdminFile } from "../../_utils/admin-upload";
import { MEDIA_DROP_EFFECT, MEDIA_MESSAGE } from "../_utils/media-constants";

export type TFileUploadOptions<T> = {
	pathFor: (file: File) => string;
	problemOf: (file: File) => string | null;
	onUploaded: (response: T) => void;
	success: string;
};

export type TUploadControl = {
	busy: boolean;
	progress: number;
	dragging: boolean;
	error: TAdminAlert | null;
	success: string | null;
	onInputChange: (event: ChangeEvent<HTMLInputElement>) => void;
	onDragOver: (event: DragEvent<HTMLElement>) => void;
	onDragLeave: () => void;
	onDrop: (event: DragEvent<HTMLElement>) => void;
};

export const useFileUpload = <T>(
	options: TFileUploadOptions<T>,
): TUploadControl => {
	const router = useRouter();
	const [busy, setBusy] = useState(false);
	const [progress, setProgress] = useState(0);
	const [dragging, setDragging] = useState(false);
	const [error, setError] = useState<TAdminAlert | null>(null);
	const [success, setSuccess] = useState<string | null>(null);

	const send = async (file: File): Promise<void> => {
		const problem = options.problemOf(file);
		setSuccess(null);
		setError(problem === null ? null : alertOf(problem));
		if (problem !== null || busy) {
			return;
		}
		setBusy(true);
		setProgress(0);
		try {
			const response = await uploadAdminFile<T>(
				options.pathFor(file),
				file,
				setProgress,
			);
			options.onUploaded(response);
			setSuccess(options.success);
		} catch (cause) {
			if (
				cause instanceof ECmsRequestError &&
				cause.status === HTTP_STATUS.UNAUTHORIZED
			) {
				router.replace(ROUTE.ADMIN_LOGIN);
			}
			setError(alertFrom(cause, MEDIA_MESSAGE.UPLOAD_FAILED));
		} finally {
			setBusy(false);
		}
	};

	const sendFirst = (files: FileList | null): void => {
		const file = files?.item(0);
		if (file) {
			void send(file);
		}
	};

	return {
		busy,
		progress,
		dragging,
		error,
		success,
		onInputChange: (event: ChangeEvent<HTMLInputElement>): void => {
			sendFirst(event.target.files);
			event.target.value = "";
		},
		onDragOver: (event: DragEvent<HTMLElement>): void => {
			event.preventDefault();
			event.dataTransfer.dropEffect = MEDIA_DROP_EFFECT;
			setDragging(true);
		},
		onDragLeave: (): void => setDragging(false),
		onDrop: (event: DragEvent<HTMLElement>): void => {
			event.preventDefault();
			setDragging(false);
			sendFirst(event.dataTransfer.files);
		},
	};
};
