import { A, O, pipe } from "@mobily/ts-belt";
import {
	ARTICLES_PER_PAGE,
	FIRST_PAGE,
	MAX_LISTED_PAGES,
} from "../_constants/article-paging";

export type TPageLink = {
	page: number;
	gapBefore: boolean;
};

const ascending = (first: number, second: number): number => first - second;

export const pageCount = (total: number): number =>
	Math.ceil(total / ARTICLES_PER_PAGE);

export const currentPage = (requested: number, pages: number): number =>
	Math.min(requested, Math.max(FIRST_PAGE, pages));

export const hasMultiplePages = (pages: number): boolean => pages > FIRST_PAGE;

export const pageSlice = <TItem>(
	items: readonly TItem[],
	page: number,
): readonly TItem[] =>
	A.slice(items, (page - FIRST_PAGE) * ARTICLES_PER_PAGE, ARTICLES_PER_PAGE);

const listedPages = (current: number, pages: number): readonly number[] =>
	pages <= MAX_LISTED_PAGES
		? A.range(FIRST_PAGE, pages)
		: pipe(
				[
					FIRST_PAGE,
					Math.max(FIRST_PAGE, current - 1),
					current,
					Math.min(pages, current + 1),
					pages,
				],
				A.uniq,
				A.sort(ascending),
			);

export const pageLinks = (
	current: number,
	pages: number,
): readonly TPageLink[] => {
	const listed = listedPages(current, pages);
	return A.mapWithIndex(
		listed,
		(index: number, page: number): TPageLink => ({
			page,
			gapBefore: pipe(
				A.get(listed, index - 1),
				O.mapWithDefault(
					false,
					(previous: number): boolean => page - previous > 1,
				),
			),
		}),
	);
};
