const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const SCROLL_BEHAVIOR = {
	SMOOTH: "smooth",
	INSTANT: "auto",
} as const;

const SCROLL_BLOCK = "start";

export const revealHeading = (heading: HTMLElement | null): void => {
	if (!heading) {
		return;
	}
	const reduceMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
	heading.scrollIntoView({
		behavior: reduceMotion ? SCROLL_BEHAVIOR.INSTANT : SCROLL_BEHAVIOR.SMOOTH,
		block: SCROLL_BLOCK,
	});
	heading.focus({ preventScroll: true });
};
