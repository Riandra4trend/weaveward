import { A, pipe } from "@mobily/ts-belt";

export type TPageItem = number | null;

const NEIGHBOURS = 1;
const FIRST_PAGE = 1;

export const paginationItems = (
	page: number,
	pageCount: number,
): readonly TPageItem[] => {
	if (pageCount <= FIRST_PAGE) {
		return [];
	}
	const pages = pipe(
		A.range(FIRST_PAGE, pageCount),
		A.filter(
			(entry: number): boolean =>
				entry === FIRST_PAGE ||
				entry === pageCount ||
				Math.abs(entry - page) <= NEIGHBOURS,
		),
	);
	return A.reduce(
		pages,
		[] as readonly TPageItem[],
		(items: readonly TPageItem[], entry: number): readonly TPageItem[] => {
			const previous = A.last(items);
			return typeof previous === "number" && entry - previous > 1
				? [...items, null, entry]
				: [...items, entry];
		},
	);
};
