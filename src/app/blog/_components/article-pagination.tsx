import { ARTICLE_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { ARIA_CURRENT_PAGE } from "../_constants/article-dom";
import { pageLabel } from "../_utils/article-labels";
import type { TPageLink } from "../_utils/paginate";
import styles from "../blog.module.css";

export type TArticlePaginationProps = {
	page: number;
	links: readonly TPageLink[];
	isFirstPage: boolean;
	isLastPage: boolean;
	onSelect: (page: number) => void;
	onPrevious: () => void;
	onNext: () => void;
};

export const ArticlePagination: FC<TArticlePaginationProps> = (
	props,
): ReactElement => (
	<nav aria-label={ARTICLE_MESSAGE.PAGINATION} className={styles.pagination}>
		<button
			type="button"
			aria-label={ARTICLE_MESSAGE.PREVIOUS_PAGE}
			disabled={props.isFirstPage}
			onClick={props.onPrevious}
		>
			{ARTICLE_MESSAGE.PREVIOUS_SYMBOL}
		</button>
		{A.map(
			props.links,
			(link: TPageLink): ReactElement => (
				<span className={styles.pageNumber} key={link.page}>
					{link.gapBefore ? (
						<span className={styles.pageGap} aria-hidden="true">
							{ARTICLE_MESSAGE.PAGE_GAP}
						</span>
					) : null}
					<button
						type="button"
						aria-label={pageLabel(link.page)}
						aria-current={
							link.page === props.page ? ARIA_CURRENT_PAGE : undefined
						}
						onClick={(): void => props.onSelect(link.page)}
					>
						{link.page}
					</button>
				</span>
			),
		)}
		<button
			type="button"
			aria-label={ARTICLE_MESSAGE.NEXT_PAGE}
			disabled={props.isLastPage}
			onClick={props.onNext}
		>
			{ARTICLE_MESSAGE.NEXT_SYMBOL}
		</button>
	</nav>
);
