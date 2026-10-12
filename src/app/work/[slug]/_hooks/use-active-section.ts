import { A, O, S } from "@mobily/ts-belt";
import { useEffect, useState } from "react";
import { ACTIVE_SECTION_MARGIN } from "../_constants/interaction";

const ID_SEPARATOR = " ";

const sectionElements = (ids: readonly string[]): readonly HTMLElement[] =>
	A.filterMap(
		ids,
		(id: string): HTMLElement | undefined =>
			document.getElementById(id) ?? undefined,
	);

export const useActiveSection = (
	ids: readonly string[],
): string | undefined => {
	const [active, setActive] = useState<string | undefined>(undefined);
	const key = A.join(ids, ID_SEPARATOR);
	useEffect((): (() => void) => {
		const order = A.filter(
			S.split(key, ID_SEPARATOR),
			(id: string): boolean => !S.isEmpty(id),
		);
		const visible = new Set<string>();
		const observer = new IntersectionObserver(
			(entries: IntersectionObserverEntry[]): void => {
				A.forEach(entries, (entry: IntersectionObserverEntry): void => {
					if (entry.isIntersecting) {
						visible.add(entry.target.id);
						return;
					}
					visible.delete(entry.target.id);
				});
				const first = O.toUndefined(
					A.find(order, (id: string): boolean => visible.has(id)),
				);
				if (first !== undefined) {
					setActive(first);
				}
			},
			{ rootMargin: ACTIVE_SECTION_MARGIN },
		);
		A.forEach(sectionElements(order), (element: HTMLElement): void =>
			observer.observe(element),
		);
		return (): void => observer.disconnect();
	}, [key]);
	return active;
};
