import { A, S } from "@mobily/ts-belt";
import type { TCmsArticleStatus } from "@/lib/cms/constants";
import type { TCmsArticle } from "@/lib/cms/types";
import { CMS_MESSAGE } from "@/messages";
import {
	LIBRARY_FILTER,
	LIBRARY_PAGE_SIZE,
	type TLibraryFilter,
} from "../_constants/library";
import { fillMessage } from "./fill-message";

const SPACE = " ";

const searchableText = (article: TCmsArticle): string =>
	S.toLowerCase(
		`${article.title}${SPACE}${article.category}${SPACE}${A.join(article.tags, SPACE)}`,
	);

export const filterArticles = (
	articles: readonly TCmsArticle[],
	filter: TLibraryFilter,
	search: string,
): readonly TCmsArticle[] => {
	const query = S.trim(S.toLowerCase(search));
	return A.filter(
		articles,
		(article): boolean =>
			(filter === LIBRARY_FILTER.ALL || article.status === filter) &&
			S.includes(searchableText(article), query),
	);
};

const byCodeUnit = (left: string, right: string): number =>
	Number(left > right) - Number(left < right);

export const articleCategories = (
	articles: readonly TCmsArticle[],
): readonly string[] =>
	A.sort(
		A.uniq(A.map(articles, (article): string => article.category)),
		byCodeUnit,
	);

export const countByStatus = (
	articles: readonly TCmsArticle[],
	status: TCmsArticleStatus,
): number =>
	A.filter(articles, (article): boolean => article.status === status).length;

export const pageCount = (total: number): number =>
	Math.max(1, Math.ceil(total / LIBRARY_PAGE_SIZE));

export const pageItems = (
	articles: readonly TCmsArticle[],
	page: number,
): readonly TCmsArticle[] =>
	A.slice(articles, (page - 1) * LIBRARY_PAGE_SIZE, LIBRARY_PAGE_SIZE);

const rangeText = (page: number, total: number): string =>
	total
		? `${(page - 1) * LIBRARY_PAGE_SIZE + 1}${CMS_MESSAGE.LIBRARY.RANGE_SEPARATOR}${Math.min(page * LIBRARY_PAGE_SIZE, total)}`
		: CMS_MESSAGE.LIBRARY.RANGE_EMPTY;

export const rangeLabel = (page: number, total: number): string =>
	fillMessage(CMS_MESSAGE.LIBRARY.RANGE, {
		range: rangeText(page, total),
		total,
	});

export const pageLabel = (page: number, pages: number): string =>
	fillMessage(CMS_MESSAGE.LIBRARY.PAGE, { page, pages });
