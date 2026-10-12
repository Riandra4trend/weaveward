"use client";

import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";
import type { TLibraryStats } from "../_hooks/use-library-filters";

export type TLibraryStatsProps = {
	stats: TLibraryStats;
};

type TStatCard = {
	label: string;
	value: number;
	note: string;
};

const statCards = (stats: TLibraryStats): readonly TStatCard[] => [
	{
		label: CMS_MESSAGE.LIBRARY.STAT_TOTAL,
		value: stats.total,
		note: CMS_MESSAGE.LIBRARY.STAT_TOTAL_NOTE,
	},
	{
		label: CMS_MESSAGE.LIBRARY.STAT_PUBLISHED,
		value: stats.published,
		note: CMS_MESSAGE.LIBRARY.STAT_PUBLISHED_NOTE,
	},
	{
		label: CMS_MESSAGE.LIBRARY.STAT_DRAFTS,
		value: stats.drafts,
		note: CMS_MESSAGE.LIBRARY.STAT_DRAFTS_NOTE,
	},
];

export const LibraryStats: FC<TLibraryStatsProps> = (props): ReactElement => (
	<div className={styles.stats}>
		{A.map(
			statCards(props.stats),
			(card): ReactElement => (
				<div key={card.label}>
					<span>{card.label}</span>
					<strong>{card.value}</strong>
					<p>{card.note}</p>
				</div>
			),
		)}
	</div>
);
