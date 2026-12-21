"use client";

import { A } from "@mobily/ts-belt";
import type { ChangeEvent, FC, ReactElement } from "react";
import {
	CATALOG_SORTS,
	type TCatalogSort,
} from "@/lib/marketplace/constants/catalog";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_CATALOG_PARAM } from "@/shared/marketplace-routes";
import { CATALOG_DOM_ID, SORT_LABEL } from "../_constants/catalog";
import type { TCatalogBrowser } from "../_hooks/use-catalog-browser";
import styles from "../catalog.module.css";

export type TCatalogToolbarProps = {
	browser: TCatalogBrowser;
};

const BROWSE = MARKETPLACE_MESSAGE.BROWSE;
const SEARCH = "search";
const DIALOG = "dialog";

export const CatalogToolbar: FC<TCatalogToolbarProps> = (
	props,
): ReactElement => {
	const browser = props.browser;
	return (
		<div className={styles.toolbar}>
			<div className={styles.search} role={SEARCH}>
				<label htmlFor={CATALOG_DOM_ID.SEARCH} className="sr-only">
					{BROWSE.SEARCH_LABEL}
				</label>
				<input
					id={CATALOG_DOM_ID.SEARCH}
					type={SEARCH}
					name={MARKETPLACE_CATALOG_PARAM.QUERY}
					enterKeyHint={SEARCH}
					placeholder={BROWSE.SEARCH_PLACEHOLDER}
					className={styles.searchInput}
					value={browser.draft.query}
					onChange={(event: ChangeEvent<HTMLInputElement>): void =>
						browser.stage({ query: event.target.value })
					}
				/>
				<button
					type="submit"
					className={`button button-primary ${styles.searchButton}`}
				>
					{BROWSE.SEARCH_SUBMIT}
				</button>
			</div>
			<div className={styles.toolbarEnd}>
				<button
					type="button"
					className={styles.filterToggle}
					aria-haspopup={DIALOG}
					onClick={browser.openSheet}
				>
					<span className={styles.filterIcon} aria-hidden="true" />
					{browser.activeCount > 0
						? BROWSE.FILTERS_OPEN_COUNT(browser.activeCount)
						: BROWSE.FILTERS_OPEN}
				</button>
				<label htmlFor={CATALOG_DOM_ID.SORT} className={styles.sortLabel}>
					{BROWSE.SORT_LABEL}
				</label>
				<select
					id={CATALOG_DOM_ID.SORT}
					name={MARKETPLACE_CATALOG_PARAM.SORT}
					className={styles.select}
					value={browser.draft.sort}
					onChange={(event: ChangeEvent<HTMLSelectElement>): void =>
						browser.commit({ sort: event.target.value as TCatalogSort })
					}
				>
					{A.map(
						CATALOG_SORTS,
						(sort: TCatalogSort): ReactElement => (
							<option key={sort} value={sort}>
								{SORT_LABEL[sort]}
							</option>
						),
					)}
				</select>
			</div>
		</div>
	);
};
