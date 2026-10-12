import {
	type KeyboardEvent,
	type MouseEvent,
	type RefObject,
	useEffect,
	useRef,
	useState,
} from "react";
import { match } from "ts-pattern";
import { KEY } from "../_constants/interaction";

export type TLightbox = {
	dialog: RefObject<HTMLDialogElement | null>;
	index: number | undefined;
	open: (index: number, trigger: HTMLElement) => void;
	close: () => void;
	previous: () => void;
	next: () => void;
	onClose: () => void;
	onKeyDown: (event: KeyboardEvent<HTMLDialogElement>) => void;
	onBackdropClick: (event: MouseEvent<HTMLDialogElement>) => void;
};

const BACKWARD = -1;

const FORWARD = 1;

export const useLightbox = (count: number): TLightbox => {
	const dialog = useRef<HTMLDialogElement>(null);
	const trigger = useRef<HTMLElement | null>(null);
	const [index, setIndex] = useState<number | undefined>(undefined);

	useEffect((): void => {
		const element = dialog.current;
		if (index !== undefined && element !== null && !element.open) {
			element.showModal();
		}
	}, [index]);

	const step = (delta: number): void =>
		setIndex((current: number | undefined): number | undefined =>
			current === undefined ? current : (current + delta + count) % count,
		);

	const close = (): void => dialog.current?.close();

	return {
		dialog,
		index,
		open: (next: number, source: HTMLElement): void => {
			trigger.current = source;
			setIndex(next);
		},
		close,
		previous: (): void => step(BACKWARD),
		next: (): void => step(FORWARD),
		onClose: (): void => {
			setIndex(undefined);
			trigger.current?.focus();
		},
		onKeyDown: (event: KeyboardEvent<HTMLDialogElement>): void =>
			match(event.key)
				.with(KEY.ARROW_LEFT, (): void => {
					event.preventDefault();
					step(BACKWARD);
				})
				.with(KEY.ARROW_RIGHT, (): void => {
					event.preventDefault();
					step(FORWARD);
				})
				.otherwise((): void => undefined),
		onBackdropClick: (event: MouseEvent<HTMLDialogElement>): void => {
			if (event.target === event.currentTarget) {
				close();
			}
		},
	};
};
