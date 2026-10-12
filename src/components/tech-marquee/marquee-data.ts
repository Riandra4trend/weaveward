import { A, type Option } from "@mobily/ts-belt";
import type { TTechIcon, TTechItem } from "@/content/tech-stack";

const SECONDS_PER_ITEM = 3.2;
const SECONDS_UNIT = "s";

export const marqueeDuration = (itemCount: number): string =>
	`${Math.round(itemCount * SECONDS_PER_ITEM)}${SECONDS_UNIT}`;

export const uniqueIcons = (
	items: readonly TTechItem[],
): readonly TTechIcon[] =>
	A.uniq(A.filterMap(items, (item: TTechItem): Option<TTechIcon> => item.icon));
