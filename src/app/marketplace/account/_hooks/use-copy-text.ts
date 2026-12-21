import { useEffect, useState } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";

const COPIED_RESET_MS = 2500;

export type TCopyText = {
	copied: boolean;
	error: string | null;
	copy: () => Promise<void>;
};

export const useCopyText = (text: string): TCopyText => {
	const [copied, setCopied] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);

	useEffect((): (() => void) | undefined => {
		if (!copied) {
			return undefined;
		}
		const timer = window.setTimeout(
			(): void => setCopied(false),
			COPIED_RESET_MS,
		);
		return (): void => window.clearTimeout(timer);
	}, [copied]);

	const copy = async (): Promise<void> => {
		setError(null);
		try {
			await navigator.clipboard.writeText(text);
			setCopied(true);
		} catch {
			setError(MARKETPLACE_MESSAGE.ACCOUNT_LIBRARY.LICENSE_COPY_FAILED);
		}
	};

	return { copied, error, copy };
};
