"use client";

import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";
import {
	LIBRARY_FILTER,
	LIBRARY_FILTERS,
	type TLibraryFilter,
} from "../_constants/library";
import type { TLibraryFilters } from "../_hooks/use-library-filters";

export type TLibraryToolbarProps = {
	filters: TLibraryFilters;
};

const FILTER_LABEL: Readonly<Record<TLibraryFilter, string>> = {
	[LIBRARY_FILTER.ALL]: CMS_MESSAGE.LIBRARY.FILTER_ALL,
	[LIBRARY_FILTER.PUBLISHED]: CMS_MESSAGE.LIBRARY.FILTER_PUBLISHED,
	[LIBRARY_FILTER.DRAFT]: CMS_MESSAGE.LIBRARY.FILTER_DRAFTS,
};

export const LibraryToolbar: FC<TLibraryToolbarProps> = (
	props,
): ReactElement => (
	<div className={styles.libraryToolbar}>
		<div
			className={styles.statusFilters}
			role="toolbar"
			aria-label={CMS_MESSAGE.LIBRARY.FILTER_LABEL}
		>
			{A.map(
				LIBRARY_FILTERS,
				(status): ReactElement => (
					<button
						type="button"
						key={status}
						aria-pressed={props.filters.filter === status}
						onClick={(): void => props.filters.changeFilter(status)}
					>
						{FILTER_LABEL[status]}
					</button>
				),
			)}
		</div>
		<label className={styles.search}>
			<span className="sr-only">{CMS_MESSAGE.LIBRARY.SEARCH_LABEL}</span>
			<input
				type="search"
				value={props.filters.search}
				placeholder={CMS_MESSAGE.LIBRARY.SEARCH_PLACEHOLDER}
				onChange={(event): void =>
					props.filters.changeSearch(event.target.value)
				}
			/>
		</label>
	</div>
);
