"use client";

import { useCallback, useState } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";

const C = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.CATEGORIES;

export type TCategoryEditing = {
	editing: string | null;
	notice: string | null;
	start: (slug: string) => void;
	cancel: () => void;
	finish: () => void;
};

export const useCategoryEditing = (): TCategoryEditing => {
	const [editing, setEditing] = useState<string | null>(null);
	const [notice, setNotice] = useState<string | null>(null);
	const start = useCallback((slug: string): void => {
		setNotice(null);
		setEditing(slug);
	}, []);
	const cancel = useCallback((): void => setEditing(null), []);
	const finish = useCallback((): void => {
		setEditing(null);
		setNotice(C.UPDATED);
	}, []);
	return { editing, notice, start, cancel, finish };
};
