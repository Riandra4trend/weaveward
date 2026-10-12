import { A, S } from "@mobily/ts-belt";
import {
	type ChangeEvent,
	type RefObject,
	useMemo,
	useRef,
	useState,
} from "react";
import { FIRST_PAGE } from "../_constants/article-paging";
import { resultLabel } from "../_utils/article-labels";
import type { TArticleListItem } from "../_utils/article-list-item";
import {
	NO_ARTICLE_FILTERS,
	type TArticleFilters,
} from "../_utils/article-query";
import {
	categoryOptions,
	filterArticles,
	type TCategoryOption,
} from "../_utils/filter-articles";
import {
	currentPage,
	hasMultiplePages,
	pageCount,
	pageLinks,
	pageSlice,
	type TPageLink,
} from "../_utils/paginate";
import { revealHeading } from "../_utils/reveal-heading";

export type TArticleBrowserProps = {
	items: readonly TArticleListItem[];
	initialFilters: TArticleFilters;
};

export type TArticleBrowser = {
	filters: TArticleFilters;
	categories: readonly TCategoryOption[];
	visible: readonly TArticleListItem[];
	resultLabel: string;
	hasRemovableFilters: boolean;
	page: number;
	isFirstPage: boolean;
	isLastPage: boolean;
	hasPagination: boolean;
	pageLinks: readonly TPageLink[];
	headingRef: RefObject<HTMLHeadingElement | null>;
	changeSearch: (event: ChangeEvent<HTMLInputElement>) => void;
	clearSearch: () => void;
	selectCategory: (category: string) => void;
	clearCategory: () => void;
	clearTag: () => void;
	clearService: () => void;
	reset: () => void;
	goToPage: (page: number) => void;
	goToPreviousPage: () => void;
	goToNextPage: () => void;
};

const EMPTY = "";

export const useArticleBrowser = (
	props: TArticleBrowserProps,
): TArticleBrowser => {
	const [filters, setFilters] = useState<TArticleFilters>(props.initialFilters);
	const [requestedPage, setRequestedPage] = useState<number>(FIRST_PAGE);
	const headingRef = useRef<HTMLHeadingElement>(null);
	const categories = useMemo(
		(): readonly TCategoryOption[] => categoryOptions(props.items),
		[props.items],
	);
	const filtered = useMemo(
		(): readonly TArticleListItem[] => filterArticles(props.items, filters),
		[props.items, filters],
	);
	const pages = pageCount(A.length(filtered));
	const page = currentPage(requestedPage, pages);
	const updateFilters = (changes: Partial<TArticleFilters>): void => {
		setFilters(
			(previous: TArticleFilters): TArticleFilters => ({
				...previous,
				...changes,
			}),
		);
		setRequestedPage(FIRST_PAGE);
	};
	const goToPage = (next: number): void => {
		setRequestedPage(next);
		revealHeading(headingRef.current);
	};
	return {
		filters,
		categories,
		visible: pageSlice(filtered, page),
		resultLabel: resultLabel(A.length(filtered), filters.search),
		hasRemovableFilters:
			S.isNotEmpty(filters.tag) || S.isNotEmpty(filters.service),
		page,
		isFirstPage: page === FIRST_PAGE,
		isLastPage: page === pages,
		hasPagination: hasMultiplePages(pages),
		pageLinks: pageLinks(page, pages),
		headingRef,
		changeSearch: (event: ChangeEvent<HTMLInputElement>): void =>
			updateFilters({ search: event.target.value }),
		clearSearch: (): void => updateFilters({ search: EMPTY }),
		selectCategory: (category: string): void => updateFilters({ category }),
		clearCategory: (): void => updateFilters({ category: EMPTY }),
		clearTag: (): void => updateFilters({ tag: EMPTY }),
		clearService: (): void => updateFilters({ service: EMPTY }),
		reset: (): void => updateFilters(NO_ARTICLE_FILTERS),
		goToPage,
		goToPreviousPage: (): void => goToPage(page - 1),
		goToNextPage: (): void => goToPage(page + 1),
	};
};
