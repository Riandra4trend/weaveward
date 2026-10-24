import { type RefObject, useEffect, useState } from "react";
import { PRESENCE_THRESHOLD } from "../_constants/hero-stage";
import {
	STAGE_EVENT,
	STAGE_MEDIA,
	VISIBILITY_STATE,
} from "../_constants/hero-stage-dom";

export type THeroPresence = {
	visible: boolean;
	reducedMotion: boolean;
	finePointer: boolean;
};

export const useHeroPresence = (
	ref: RefObject<HTMLElement | null>,
): THeroPresence => {
	const [onScreen, setOnScreen] = useState(true);
	const [tabVisible, setTabVisible] = useState(true);
	const [reducedMotion, setReducedMotion] = useState(false);
	const [finePointer, setFinePointer] = useState(false);

	useEffect((): (() => void) | undefined => {
		const element = ref.current;
		if (!element) {
			return undefined;
		}
		const observer = new IntersectionObserver(
			(entries: IntersectionObserverEntry[]): void => {
				const entry = entries[0];
				if (entry) {
					setOnScreen(entry.isIntersecting);
				}
			},
			{ threshold: PRESENCE_THRESHOLD },
		);
		observer.observe(element);
		const syncTab = (): void =>
			setTabVisible(document.visibilityState === VISIBILITY_STATE.VISIBLE);
		const motion = window.matchMedia(STAGE_MEDIA.REDUCED_MOTION);
		const pointer = window.matchMedia(STAGE_MEDIA.FINE_POINTER);
		const syncMedia = (): void => {
			setReducedMotion(motion.matches);
			setFinePointer(pointer.matches);
		};
		syncTab();
		syncMedia();
		document.addEventListener(STAGE_EVENT.VISIBILITY_CHANGE, syncTab);
		motion.addEventListener(STAGE_EVENT.CHANGE, syncMedia);
		pointer.addEventListener(STAGE_EVENT.CHANGE, syncMedia);
		return (): void => {
			observer.disconnect();
			document.removeEventListener(STAGE_EVENT.VISIBILITY_CHANGE, syncTab);
			motion.removeEventListener(STAGE_EVENT.CHANGE, syncMedia);
			pointer.removeEventListener(STAGE_EVENT.CHANGE, syncMedia);
		};
	}, [ref]);

	return { visible: onScreen && tabVisible, reducedMotion, finePointer };
};
