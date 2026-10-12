import { ARTICLE_MESSAGE } from "@/messages";
import { useState } from "react";
import { match } from "ts-pattern";

const COPY_STATUS = {
	IDLE: "idle",
	COPIED: "copied",
	FAILED: "failed",
} as const;

type TCopyStatus = (typeof COPY_STATUS)[keyof typeof COPY_STATUS];

export type TCopyLink = {
	label: string;
	announcement: string;
	copy: () => Promise<void>;
};

const EMPTY = "";

const statusLabel = (status: TCopyStatus): string =>
	match(status)
		.with(COPY_STATUS.IDLE, (): string => ARTICLE_MESSAGE.COPY_LINK)
		.with(COPY_STATUS.COPIED, (): string => ARTICLE_MESSAGE.COPY_LINK_DONE)
		.with(COPY_STATUS.FAILED, (): string => ARTICLE_MESSAGE.COPY_LINK_FAILED)
		.exhaustive();

export const useCopyLink = (): TCopyLink => {
	const [status, setStatus] = useState<TCopyStatus>(COPY_STATUS.IDLE);
	const copy = async (): Promise<void> => {
		try {
			await navigator.clipboard.writeText(window.location.href);
			setStatus(COPY_STATUS.COPIED);
		} catch {
			setStatus(COPY_STATUS.FAILED);
		}
	};
	return {
		label: statusLabel(status),
		announcement: status === COPY_STATUS.IDLE ? EMPTY : statusLabel(status),
		copy,
	};
};
