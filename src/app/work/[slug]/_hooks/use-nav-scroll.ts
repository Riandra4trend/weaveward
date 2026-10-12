import { anchorPath } from "@/shared/routes";
import { type RefObject, useEffect } from "react";
import {
	REDUCED_MOTION_QUERY,
	SCROLL_BEHAVIOR,
} from "../_constants/interaction";

const HALF = 2;

const anchorSelector = (href: string): string => `a[href="${href}"]`;

const scrollBehavior = (): ScrollBehavior =>
	window.matchMedia(REDUCED_MOTION_QUERY).matches
		? SCROLL_BEHAVIOR.AUTO
		: SCROLL_BEHAVIOR.SMOOTH;

export const useNavScroll = (
	list: RefObject<HTMLOListElement | null>,
	active: string | undefined,
): void => {
	useEffect((): void => {
		const container = list.current;
		if (
			container === null ||
			active === undefined ||
			container.scrollWidth <= container.clientWidth
		) {
			return;
		}
		const link = container.querySelector<HTMLAnchorElement>(
			anchorSelector(anchorPath(active)),
		);
		if (link === null) {
			return;
		}
		const left =
			link.offsetLeft - (container.clientWidth - link.offsetWidth) / HALF;
		container.scrollTo({ left, behavior: scrollBehavior() });
	}, [active, list]);
};
