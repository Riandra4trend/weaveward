import { type RefObject, useEffect, useRef, useState } from "react";

export type TReadMore = {
	body: RefObject<HTMLDivElement | null>;
	expanded: boolean;
	overflowing: boolean;
	toggle: () => void;
};

const OVERFLOW_TOLERANCE = 1;

export const useReadMore = (): TReadMore => {
	const body = useRef<HTMLDivElement>(null);
	const [expanded, setExpanded] = useState<boolean>(false);
	const [overflowing, setOverflowing] = useState<boolean>(false);

	useEffect((): (() => void) | undefined => {
		const element = body.current;
		if (element === null || expanded) {
			return undefined;
		}
		const measure = (): void =>
			setOverflowing(
				element.scrollHeight > element.clientHeight + OVERFLOW_TOLERANCE,
			);
		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(element);
		return (): void => observer.disconnect();
	}, [expanded]);

	return {
		body,
		expanded,
		overflowing,
		toggle: (): void => setExpanded((current: boolean): boolean => !current),
	};
};
