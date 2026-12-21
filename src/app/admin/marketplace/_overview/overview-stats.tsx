import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TRevenueTotals } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import styles from "../marketplace-admin.module.css";
import { overviewStatItems, type TStatItem } from "./stat-items";

type TOverviewStatsProps = {
	revenue: TRevenueTotals;
};

const M = MARKETPLACE_MESSAGE.ADMIN_OVERVIEW;

export const OverviewStats: FC<TOverviewStatsProps> = (props): ReactElement => (
	<section aria-label={M.STATS_LABEL}>
		<dl className={styles.stats}>
			{A.map(
				overviewStatItems(props.revenue),
				(item: TStatItem): ReactElement => (
					<div className={styles.stat} key={item.label}>
						<dt>{item.label}</dt>
						<dd>{item.value}</dd>
						<dd>
							<p>{item.hint}</p>
						</dd>
					</div>
				),
			)}
		</dl>
	</section>
);
