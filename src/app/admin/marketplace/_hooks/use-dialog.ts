"use client";

import { type RefObject, useCallback, useRef } from "react";

export type TDialogControl = {
	ref: RefObject<HTMLDialogElement | null>;
	open: () => void;
	close: () => void;
};

export const useDialog = (): TDialogControl => {
	const ref = useRef<HTMLDialogElement | null>(null);
	const open = useCallback((): void => ref.current?.showModal(), []);
	const close = useCallback((): void => ref.current?.close(), []);
	return { ref, open, close };
};
