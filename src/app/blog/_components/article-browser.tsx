"use client";

import { ARTICLE_MESSAGE } from "@/messages";
import type { FC, ReactElement } from "react";
import { ARTICLE_DOM_ID } from "../_constants/article-dom";
import {
	type TArticleBrowserProps,
	useArticleBrowser,
} from "../_hooks/use-article-browser";
import styles from "../blog.module.css";
import { ArticleActiveFilters } from "./article-active-filters";
import { ArticleCategoryFilters } from "./article-category-filters";
import { ArticlePagination } from "./article-pagination";
import { ArticleResults } from "./article-results";
import { ArticleSearch } from "./article-search";

export const ArticleBrowser: FC<TArticleBrowserProps> = (
	props,
): ReactElement => {
	const browser = useArticleBrowser(props);
	return (
		<>
			<h2
				id={ARTICLE_DOM_ID.LIBRARY_HEADING}
				ref={browser.headingRef}
				tabIndex={-1}
				className={styles.libraryHeading}
			>
				{ARTICLE_MESSAGE.LIBRARY_HEADING}
			</h2>
			<ArticleSearch
				value={browser.filters.search}
				resultLabel={browser.resultLabel}
				onChange={browser.changeSearch}
				onClear={browser.clearSearch}
			/>
			<ArticleCategoryFilters
				categories={browser.categories}
				selected={browser.filters.category}
				onSelect={browser.selectCategory}
				onClear={browser.clearCategory}
			/>
			{browser.hasRemovableFilters ? (
				<ArticleActiveFilters
					tag={browser.filters.tag}
					service={browser.filters.service}
					onClearTag={browser.clearTag}
					onClearService={browser.clearService}
				/>
			) : null}
			<ArticleResults items={browser.visible} onReset={browser.reset} />
			{browser.hasPagination ? (
				<ArticlePagination
					page={browser.page}
					links={browser.pageLinks}
					isFirstPage={browser.isFirstPage}
					isLastPage={browser.isLastPage}
					onSelect={browser.goToPage}
					onPrevious={browser.goToPreviousPage}
					onNext={browser.goToNextPage}
				/>
			) : null}
		</>
	);
};
