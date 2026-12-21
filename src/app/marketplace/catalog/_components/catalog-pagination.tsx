import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import {
	catalogHref,
	type TCatalogState,
} from "@/lib/marketplace/storefront/catalog-query";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { ARIA_CURRENT } from "@/components/site-header/nav-links";
import { paginationItems, type TPageItem } from "../_utils/pagination";
import styles from "../catalog.module.css";

export type TCatalogPaginationProps = {
	state: TCatalogState;
	page: number;
	pageCount: number;
};

const BROWSE = MARKETPLACE_MESSAGE.BROWSE;
const GAP = "...";

export const CatalogPagination: FC<TCatalogPaginationProps> = (
	props,
): ReactElement => (
	<nav className={styles.pagination} aria-label={BROWSE.PAGINATION_LABEL}>
		<p className={styles.pageStatus}>
			{BROWSE.PAGINATION_STATUS(props.page, props.pageCount)}
		</p>
		<ul className={styles.pageList}>
			{props.page > 1 && (
				<li>
					<Link
						href={catalogHref(props.state, { page: props.page - 1 })}
						className={styles.pageStep}
					>
						{BROWSE.PAGINATION_PREVIOUS}
					</Link>
				</li>
			)}
			{A.mapWithIndex(
				paginationItems(props.page, props.pageCount),
				(index: number, item: TPageItem): ReactElement => (
					<li key={item ?? `${GAP}${index}`} className={styles.pageNumberItem}>
						{item === null ? (
							<span className={styles.pageGap} aria-hidden="true">
								{GAP}
							</span>
						) : (
							<Link
								href={catalogHref(props.state, { page: item })}
								className={styles.pageNumber}
								aria-label={BROWSE.PAGINATION_PAGE(item)}
								aria-current={
									item === props.page ? ARIA_CURRENT.PAGE : undefined
								}
							>
								{item}
							</Link>
						)}
					</li>
				),
			)}
			{props.page < props.pageCount && (
				<li>
					<Link
						href={catalogHref(props.state, { page: props.page + 1 })}
						className={styles.pageStep}
					>
						{BROWSE.PAGINATION_NEXT}
					</Link>
				</li>
			)}
		</ul>
	</nav>
);
