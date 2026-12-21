import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TReviewItem } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { adminMarketplaceProductPath } from "@/shared/marketplace-routes";
import { EmptyState } from "../_components/empty-state";
import { fillTemplate, formatDate, formatNumber } from "../_utils/format";
import styles from "../marketplace-admin.module.css";
import { reviewExcerpt } from "./review-excerpt";
import { OVERVIEW_SECTION_ID } from "./section-ids";

type TReviewQueueProps = {
	items: readonly TReviewItem[];
	total: number;
};

const M = MARKETPLACE_MESSAGE.ADMIN_OVERVIEW;

export const ReviewQueue: FC<TReviewQueueProps> = (props): ReactElement => (
	<section
		className={styles.panel}
		aria-labelledby={OVERVIEW_SECTION_ID.REVIEW}
	>
		<h2 className={styles.panelTitle} id={OVERVIEW_SECTION_ID.REVIEW}>
			{M.REVIEW_TITLE}
		</h2>
		<p className={styles.panelLead}>
			{fillTemplate(M.REVIEW_COUNT, { count: formatNumber(props.total) })}
		</p>
		{A.isEmpty(props.items) ? (
			<EmptyState
				title={M.REVIEW_EMPTY_TITLE}
				description={M.REVIEW_EMPTY_DESCRIPTION}
			/>
		) : (
			<ul className={styles.bars}>
				{A.map(
					props.items,
					(item: TReviewItem): ReactElement => (
						<li className={styles.card} key={item.id}>
							<Link
								className={styles.rowLink}
								href={adminMarketplaceProductPath(item.id)}
								aria-label={fillTemplate(M.REVIEW_OPEN, { name: item.name })}
							>
								{item.name}
							</Link>
							<p className={styles.hint}>{reviewExcerpt(item.reviewNotes)}</p>
							<span className={styles.muted}>
								{fillTemplate(M.REVIEW_UPDATED, {
									date: formatDate(item.updatedAt),
								})}
							</span>
						</li>
					),
				)}
			</ul>
		)}
		{props.total > A.length(props.items) ? (
			<p className={styles.muted}>
				{fillTemplate(M.REVIEW_SHOWING, {
					shown: formatNumber(A.length(props.items)),
					total: formatNumber(props.total),
				})}
			</p>
		) : null}
	</section>
);
