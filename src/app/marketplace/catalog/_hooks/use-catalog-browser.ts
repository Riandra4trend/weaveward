"use client";

import { A } from "@mobily/ts-belt";
import { useRouter } from "next/navigation";
import {
	type FormEvent,
	type RefObject,
	type MouseEvent,
	useCallback,
	useRef,
	useState,
	useTransition,
} from "react";
import {
	catalogHref,
	DEFAULT_CATALOG_STATE,
	type TCatalogState,
} from "@/lib/marketplace/storefront/catalog-query";

export type TCatalogPatch = Partial<TCatalogState>;

export type TCatalogBrowser = {
	draft: TCatalogState;
	pending: boolean;
	activeCount: number;
	sheetRef: RefObject<HTMLDialogElement | null>;
	stage: (patch: TCatalogPatch) => void;
	commit: (patch: TCatalogPatch) => void;
	submit: (event: FormEvent<HTMLFormElement>) => void;
	openSheet: () => void;
	closeSheet: () => void;
	resetDraft: () => void;
	applyDraft: () => void;
	applySheet: () => void;
	clearDraft: () => void;
	closeOnBackdrop: (event: MouseEvent<HTMLDialogElement>) => void;
};

export const activeFilterCount = (state: TCatalogState): number =>
	A.length(state.filters) +
	(state.categorySlug === null ? 0 : 1) +
	(state.minPriceIdr === null && state.maxPriceIdr === null ? 0 : 1);

export const useCatalogBrowser = (current: TCatalogState): TCatalogBrowser => {
	const router = useRouter();
	const [draft, setDraft] = useState<TCatalogState>(current);
	const [pending, startTransition] = useTransition();
	const sheetRef = useRef<HTMLDialogElement | null>(null);

	const navigate = useCallback(
		(next: TCatalogState): void => {
			startTransition((): void => {
				router.push(catalogHref(next, {}), { scroll: false });
			});
		},
		[router],
	);

	const stage = useCallback((patch: TCatalogPatch): void => {
		setDraft(
			(previous: TCatalogState): TCatalogState => ({
				...previous,
				...patch,
			}),
		);
	}, []);

	const commit = useCallback(
		(patch: TCatalogPatch): void => {
			const next = { ...draft, ...patch };
			setDraft(next);
			navigate(next);
		},
		[draft, navigate],
	);

	const submit = useCallback(
		(event: FormEvent<HTMLFormElement>): void => {
			event.preventDefault();
			sheetRef.current?.close();
			navigate(draft);
		},
		[draft, navigate],
	);

	const openSheet = useCallback((): void => {
		setDraft(current);
		sheetRef.current?.showModal();
	}, [current]);

	const closeSheet = useCallback((): void => {
		sheetRef.current?.close();
	}, []);

	const resetDraft = useCallback((): void => {
		setDraft(current);
	}, [current]);

	const applyDraft = useCallback((): void => {
		navigate(draft);
	}, [draft, navigate]);

	const applySheet = useCallback((): void => {
		sheetRef.current?.close();
		navigate(draft);
	}, [draft, navigate]);

	const clearDraft = useCallback((): void => {
		setDraft({
			...DEFAULT_CATALOG_STATE,
			query: draft.query,
			sort: draft.sort,
		});
	}, [draft.query, draft.sort]);

	const closeOnBackdrop = useCallback(
		(event: MouseEvent<HTMLDialogElement>): void => {
			if (event.target === event.currentTarget) {
				event.currentTarget.close();
			}
		},
		[],
	);

	return {
		draft,
		pending,
		activeCount: activeFilterCount(current),
		sheetRef,
		stage,
		commit,
		submit,
		openSheet,
		closeSheet,
		resetDraft,
		applyDraft,
		applySheet,
		clearDraft,
		closeOnBackdrop,
	};
};
