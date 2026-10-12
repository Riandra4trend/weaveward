import { type KeyboardEvent, useRef, useState } from "react";
import { match, P } from "ts-pattern";
import { KEY } from "../_constants/interaction";

export type TCapabilityTabs = {
	selected: number;
	select: (index: number) => void;
	register: (index: number) => (element: HTMLButtonElement | null) => void;
	onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
};

const nextIndex = (
	key: string,
	current: number,
	count: number,
): number | undefined =>
	match(key)
		.with(
			P.union(KEY.ARROW_DOWN, KEY.ARROW_RIGHT),
			(): number => (current + 1) % count,
		)
		.with(
			P.union(KEY.ARROW_UP, KEY.ARROW_LEFT),
			(): number => (current - 1 + count) % count,
		)
		.with(KEY.HOME, (): number => 0)
		.with(KEY.END, (): number => count - 1)
		.otherwise((): undefined => undefined);

export const useCapabilityTabs = (count: number): TCapabilityTabs => {
	const [selected, setSelected] = useState<number>(0);
	const tabs = useRef<Map<number, HTMLButtonElement>>(new Map());
	return {
		selected,
		select: setSelected,
		register:
			(index: number): ((element: HTMLButtonElement | null) => void) =>
			(element: HTMLButtonElement | null): void => {
				if (element === null) {
					tabs.current.delete(index);
					return;
				}
				tabs.current.set(index, element);
			},
		onKeyDown: (event: KeyboardEvent<HTMLElement>): void => {
			const next = nextIndex(event.key, selected, count);
			if (next === undefined) {
				return;
			}
			event.preventDefault();
			setSelected(next);
			tabs.current.get(next)?.focus();
		},
	};
};
