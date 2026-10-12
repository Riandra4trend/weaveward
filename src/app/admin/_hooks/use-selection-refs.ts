import { type RefObject, useEffect, useRef } from "react";

export type TSelectionRefs = {
	active: RefObject<string | null>;
	accepted: RefObject<string | null>;
	loaded: RefObject<string | null | undefined>;
	dirty: RefObject<boolean>;
	busy: RefObject<boolean>;
};

export const useSelectionRefs = (
	selected: string | null,
	dirty: boolean,
	busy: boolean,
): TSelectionRefs => {
	const active = useRef(selected);
	const accepted = useRef(selected);
	const loaded = useRef<string | null | undefined>(undefined);
	const dirtyRef = useRef(false);
	const busyRef = useRef(false);

	useEffect((): void => {
		active.current = selected;
	}, [selected]);
	useEffect((): void => {
		dirtyRef.current = dirty;
	}, [dirty]);
	useEffect((): void => {
		busyRef.current = busy;
	}, [busy]);

	return { active, accepted, loaded, dirty: dirtyRef, busy: busyRef };
};
