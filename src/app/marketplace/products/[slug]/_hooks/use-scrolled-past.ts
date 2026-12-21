import { A } from "@mobily/ts-belt";
import { type RefObject, useEffect, useRef, useState } from "react";

export type TScrolledPast<TElement extends HTMLElement> = {
	target: RefObject<TElement | null>;
	past: boolean;
};

export const useScrolledPast = <
	TElement extends HTMLElement,
>(): TScrolledPast<TElement> => {
	const target = useRef<TElement>(null);
	const [past, setPast] = useState<boolean>(false);

	useEffect((): (() => void) | undefined => {
		const element = target.current;
		if (element === null || typeof IntersectionObserver === "undefined") {
			return undefined;
		}
		const observer = new IntersectionObserver(
			(entries: IntersectionObserverEntry[]): void => {
				A.forEach(entries, (entry: IntersectionObserverEntry): void => {
					setPast(!entry.isIntersecting && entry.boundingClientRect.bottom < 0);
				});
			},
		);
		observer.observe(element);
		return (): void => observer.disconnect();
	}, []);

	return { target, past };
};
