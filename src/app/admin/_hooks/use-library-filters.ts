import { useState } from "react";
import { CMS_ARTICLE_STATUS } from "@/lib/cms/constants";
import type { TCmsArticle } from "@/lib/cms/types";
import { LIBRARY_FILTER, type TLibraryFilter } from "../_constants/library";
import {
	countByStatus,
	filterArticles,
	pageCount,
	pageItems,
	pageLabel,
	rangeLabel,
} from "../_utils/library";

export type TLibraryStats = {
	total: number;
	published: number;
	drafts: number;
};

export type TLibraryFilters = {
	search: string;
	filter: TLibraryFilter;
	page: number;
	pages: number;
	visible: readonly TCmsArticle[];
	rangeText: string;
	pageText: string;
	stats: TLibraryStats;
	changeSearch: (search: string) => void;
	changeFilter: (filter: TLibraryFilter) => void;
	goToPage: (page: number) => void;
};

export const useLibraryFilters = (
	articles: readonly TCmsArticle[],
): TLibraryFilters => {
	const [search, setSearch] = useState("");
	const [filter, setFilter] = useState<TLibraryFilter>(LIBRARY_FILTER.ALL);
	const [requestedPage, setRequestedPage] = useState(1);
	const filtered = filterArticles(articles, filter, search);
	const pages = pageCount(filtered.length);
	const page = Math.min(requestedPage, pages);
	return {
		search,
		filter,
		page,
		pages,
		visible: pageItems(filtered, page),
		rangeText: rangeLabel(page, filtered.length),
		pageText: pageLabel(page, pages),
		stats: {
			total: articles.length,
			published: countByStatus(articles, CMS_ARTICLE_STATUS.PUBLISHED),
			drafts: countByStatus(articles, CMS_ARTICLE_STATUS.DRAFT),
		},
		changeSearch: (value): void => {
			setSearch(value);
			setRequestedPage(1);
		},
		changeFilter: (value): void => {
			setFilter(value);
			setRequestedPage(1);
		},
		goToPage: (value): void => setRequestedPage(value),
	};
};
