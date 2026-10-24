import {
	type FocusEvent,
	type KeyboardEvent,
	type RefObject,
	useEffect,
	useRef,
	useState,
} from "react";
import {
	FIRST_CAPABILITY,
	nextCapability,
	type TCapabilityKey,
} from "../_constants/capabilities";
import { TOUR } from "../_constants/hero-stage";
import { KEYBOARD_KEY, POINTER_TYPE } from "../_constants/hero-stage-dom";
import { aimDegrees, shortestTurn } from "../_utils/hero-geometry";
import { useHeroParallax } from "./use-hero-parallax";
import { useHeroPresence } from "./use-hero-presence";

const MODE = { AMBIENT: "ambient", HOVER: "hover", TOUCH: "touch" } as const;

type TMode = (typeof MODE)[keyof typeof MODE];

export type THeroStage = {
	rootRef: RefObject<HTMLElement | null>;
	active: TCapabilityKey;
	pinned: TCapabilityKey | null;
	aim: number;
	paused: boolean;
	live: boolean;
	enter: (key: TCapabilityKey, pointerType: string) => void;
	press: (key: TCapabilityKey, pointerType: string) => void;
	toggle: (key: TCapabilityKey) => void;
	focus: (key: TCapabilityKey) => void;
	leave: () => void;
	blur: (event: FocusEvent<HTMLElement>) => void;
	keyDown: (event: KeyboardEvent<HTMLElement>) => void;
};

export const useHeroStage = (): THeroStage => {
	const rootRef = useRef<HTMLElement>(null);
	const presence = useHeroPresence(rootRef);
	const [active, setActive] = useState<TCapabilityKey>(FIRST_CAPABILITY);
	const [pinned, setPinned] = useState<TCapabilityKey | null>(null);
	const [mode, setMode] = useState<TMode>(MODE.AMBIENT);
	const [interacted, setInteracted] = useState(false);
	const [aim, setAim] = useState<number>(aimDegrees(FIRST_CAPABILITY));
	const resumeRef = useRef(0);
	const motion = presence.visible && !presence.reducedMotion;

	useHeroParallax(rootRef, motion, presence.finePointer);

	useEffect((): void => {
		setAim((current: number): number =>
			shortestTurn(current, aimDegrees(active)),
		);
	}, [active]);

	const touring = motion && mode === MODE.AMBIENT;

	useEffect((): (() => void) | undefined => {
		if (!touring) {
			return undefined;
		}
		let interval = 0;
		const step = (): void =>
			setActive(
				(current: TCapabilityKey): TCapabilityKey => nextCapability(current),
			);
		const start = window.setTimeout((): void => {
			step();
			interval = window.setInterval(step, TOUR.STEP_MS);
		}, TOUR.START_MS);
		return (): void => {
			window.clearTimeout(start);
			window.clearInterval(interval);
		};
	}, [touring]);

	useEffect(
		(): (() => void) => (): void => window.clearTimeout(resumeRef.current),
		[],
	);

	const cancelResume = (): void => window.clearTimeout(resumeRef.current);

	const scheduleResume = (delay: number): void => {
		cancelResume();
		resumeRef.current = window.setTimeout(
			(): void => setMode(MODE.AMBIENT),
			delay,
		);
	};

	const engage = (key: TCapabilityKey, nextMode: TMode): void => {
		cancelResume();
		setInteracted(true);
		setMode(nextMode);
		setActive(key);
	};

	const leave = (): void => {
		if (pinned) {
			setActive(pinned);
			return;
		}
		scheduleResume(mode === MODE.TOUCH ? TOUR.RESUME_TOUCH_MS : TOUR.RESUME_MS);
	};

	return {
		rootRef,
		active,
		pinned,
		aim,
		paused: !presence.visible,
		live: interacted,
		enter: (key: TCapabilityKey, pointerType: string): void => {
			if (pointerType !== POINTER_TYPE.TOUCH) {
				engage(key, MODE.HOVER);
			}
		},
		press: (key: TCapabilityKey, pointerType: string): void => {
			if (pointerType === POINTER_TYPE.TOUCH) {
				engage(key, MODE.TOUCH);
			}
		},
		toggle: (key: TCapabilityKey): void => {
			cancelResume();
			setInteracted(true);
			setActive(key);
			setPinned((current: TCapabilityKey | null): TCapabilityKey | null =>
				current === key ? null : key,
			);
		},
		focus: (key: TCapabilityKey): void => engage(key, MODE.HOVER),
		leave,
		blur: (event: FocusEvent<HTMLElement>): void => {
			const next = event.relatedTarget;
			if (next instanceof Node && rootRef.current?.contains(next)) {
				return;
			}
			leave();
		},
		keyDown: (event: KeyboardEvent<HTMLElement>): void => {
			if (event.key === KEYBOARD_KEY.ESCAPE) {
				setPinned(null);
			}
		},
	};
};
