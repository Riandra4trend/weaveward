import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TAccountOverview } from "@/lib/marketplace/account/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { NavIcon } from "../../_components/nav-icon";
import { overviewStats, type TOverviewStat } from "../_utils/overview-stats";
import styles from "../sections.module.css";

export type TOverviewStatsProps = {
	overview: TAccountOverview;
};

export const OverviewStats: FC<TOverviewStatsProps> = (props): ReactElement => (
	<ul
		className={styles.stats}
		aria-label={MARKETPLACE_MESSAGE.ACCOUNT.OVERVIEW_STATS_LABEL}
	>
		{A.map(
			overviewStats(props.overview),
			(stat: TOverviewStat): ReactElement => (
				<li key={stat.label}>
					<Link
						href={stat.href}
						className={styles.stat}
						data-highlight={stat.highlight}
					>
						<NavIcon icon={stat.icon} className={styles.statIcon} />
						<span className={styles.statValue}>{stat.value}</span>
						<span className={styles.statLabel}>{stat.label}</span>
					</Link>
				</li>
			),
		)}
	</ul>
);
