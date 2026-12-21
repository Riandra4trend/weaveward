import {
	type KeyboardEvent,
	type MouseEvent,
	type RefObject,
	useEffect,
	useRef,
	useState,
} from "react";
import { match } from "ts-pattern";
import { KEY } from "../_constants/product";

export type TShotGallery = {
	active: number;
	select: (index: number) => void;
	dialog: RefObject<HTMLDialogElement | null>;
	viewing: number | undefined;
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

const wrap = (index: number, count: number): number => (index + count) % count;

export const useShotGallery = (count: number): TShotGallery => {
	const dialog = useRef<HTMLDialogElement>(null);
	const trigger = useRef<HTMLElement | null>(null);
	const [active, setActive] = useState<number>(0);
	const [viewing, setViewing] = useState<number | undefined>(undefined);

	useEffect((): void => {
		const element = dialog.current;
		if (viewing !== undefined && element !== null && !element.open) {
			element.showModal();
		}
	}, [viewing]);

	const step = (delta: number): void =>
		setViewing((current: number | undefined): number | undefined =>
			current === undefined ? current : wrap(current + delta, count),
		);

	const close = (): void => dialog.current?.close();

	return {
		active,
		select: setActive,
		dialog,
		viewing,
		open: (index: number, source: HTMLElement): void => {
			trigger.current = source;
			setViewing(index);
		},
		close,
		previous: (): void => step(BACKWARD),
		next: (): void => step(FORWARD),
		onClose: (): void => {
			if (viewing !== undefined) {
				setActive(viewing);
			}
			setViewing(undefined);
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
