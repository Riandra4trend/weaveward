"use client";

import type { FC, ReactElement } from "react";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";
import type { TLibraryFilters } from "../_hooks/use-library-filters";

export type TLibraryPaginationProps = {
	filters: TLibraryFilters;
};

export const LibraryPagination: FC<TLibraryPaginationProps> = (
	props,
): ReactElement => (
	<div className={styles.listFooter}>
		<span>{props.filters.rangeText}</span>
		<div>
			<button
				type="button"
				disabled={props.filters.page === 1}
				onClick={(): void => props.filters.goToPage(props.filters.page - 1)}
				aria-label={CMS_MESSAGE.LIBRARY.PREVIOUS_PAGE}
			>
				{CMS_MESSAGE.SHARED.ARROW_LEFT}
			</button>
			<span>{props.filters.pageText}</span>
			<button
				type="button"
				disabled={props.filters.page === props.filters.pages}
				onClick={(): void => props.filters.goToPage(props.filters.page + 1)}
				aria-label={CMS_MESSAGE.LIBRARY.NEXT_PAGE}
			>
				{CMS_MESSAGE.SHARED.ARROW_RIGHT}
			</button>
		</div>
	</div>
);
