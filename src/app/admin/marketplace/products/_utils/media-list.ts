import { A } from "@mobily/ts-belt";

export const moveItem = <T>(
	list: readonly T[],
	index: number,
	offset: number,
): T[] => [...A.swapAt(list, index, index + offset)];

export const replaceItem = <T>(
	list: readonly T[],
	index: number,
	next: T,
): T[] => [...A.updateAt(list, index, (): T => next)];

export const removeItem = <T>(list: readonly T[], index: number): T[] => [
	...A.removeAt(list, index),
];
