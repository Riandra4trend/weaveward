import { type RefObject, useEffect } from "react";
import { PARALLAX } from "../_constants/hero-stage";
import {
	STAGE_ATTRIBUTE,
	STAGE_EVENT,
	STAGE_VAR,
} from "../_constants/hero-stage-dom";

type TVector = { x: number; y: number };

const ORIGIN: TVector = { x: 0, y: 0 };
const EMPTY = "";
const PRECISION = 3;
const PASSIVE = { passive: true } as const;

const clamp = (value: number): number => Math.min(1, Math.max(-1, value));

const settled = (target: TVector, current: TVector): boolean =>
	Math.abs(target.x - current.x) < PARALLAX.SETTLE &&
	Math.abs(target.y - current.y) < PARALLAX.SETTLE;

const write = (element: HTMLElement, vector: TVector): void => {
	element.style.setProperty(STAGE_VAR.PX, vector.x.toFixed(PRECISION));
	element.style.setProperty(STAGE_VAR.PY, vector.y.toFixed(PRECISION));
};

const pointerTarget = (rect: DOMRect, event: PointerEvent): TVector => ({
	x: clamp(
		(event.clientX - (rect.left + rect.width / 2)) /
			(PARALLAX.REACH * rect.width),
	),
	y: clamp(
		(event.clientY - (rect.top + rect.height / 2)) /
			(PARALLAX.REACH * rect.height),
	),
});

const scrollTarget = (rect: DOMRect): TVector => {
	const half = window.innerHeight / 2;
	return { x: 0, y: clamp((rect.top + rect.height / 2 - half) / half) };
};

export const useHeroParallax = (
	ref: RefObject<HTMLElement | null>,
	enabled: boolean,
	finePointer: boolean,
): void => {
	useEffect((): (() => void) | undefined => {
		const element = ref.current;
		if (!element || !enabled) {
			return undefined;
		}
		let target: TVector = ORIGIN;
		let current: TVector = ORIGIN;
		let frame = 0;
		let last = 0;
		let rect: DOMRect | null = null;
		const tick = (now: number): void => {
			const elapsed = last ? now - last : PARALLAX.FRAME_MS;
			last = now;
			const ease =
				1 - PARALLAX.RETAIN_PER_FRAME ** (elapsed / PARALLAX.FRAME_MS);
			current = {
				x: current.x + (target.x - current.x) * ease,
				y: current.y + (target.y - current.y) * ease,
			};
			if (settled(target, current)) {
				current = target;
				write(element, current);
				frame = 0;
				last = 0;
				return;
			}
			write(element, current);
			frame = requestAnimationFrame(tick);
		};
		const schedule = (): void => {
			if (!frame) {
				frame = requestAnimationFrame(tick);
			}
		};
		const forgetRect = (): void => {
			rect = null;
		};
		const onPointerMove = (event: PointerEvent): void => {
			element.setAttribute(STAGE_ATTRIBUTE.LIVE, EMPTY);
			rect = rect ?? element.getBoundingClientRect();
			target = pointerTarget(rect, event);
			schedule();
		};
		const onPointerOut = (event: PointerEvent): void => {
			if (event.relatedTarget === null) {
				target = ORIGIN;
				schedule();
			}
		};
		const onScroll = (): void => {
			if (frame) {
				return;
			}
			frame = requestAnimationFrame((): void => {
				frame = 0;
				current = scrollTarget(element.getBoundingClientRect());
				write(element, current);
			});
		};
		if (finePointer) {
			window.addEventListener(STAGE_EVENT.POINTER_MOVE, onPointerMove, PASSIVE);
			window.addEventListener(STAGE_EVENT.POINTER_OUT, onPointerOut);
			window.addEventListener(STAGE_EVENT.SCROLL, forgetRect, PASSIVE);
			window.addEventListener(STAGE_EVENT.RESIZE, forgetRect);
		} else {
			window.addEventListener(STAGE_EVENT.SCROLL, onScroll, PASSIVE);
			onScroll();
		}
		return (): void => {
			window.removeEventListener(STAGE_EVENT.POINTER_MOVE, onPointerMove);
			window.removeEventListener(STAGE_EVENT.POINTER_OUT, onPointerOut);
			window.removeEventListener(STAGE_EVENT.SCROLL, forgetRect);
			window.removeEventListener(STAGE_EVENT.RESIZE, forgetRect);
			window.removeEventListener(STAGE_EVENT.SCROLL, onScroll);
			cancelAnimationFrame(frame);
			element.style.removeProperty(STAGE_VAR.PX);
			element.style.removeProperty(STAGE_VAR.PY);
		};
	}, [ref, enabled, finePointer]);
};
