import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import type { TActiveChip } from "../_utils/active-filters";
import styles from "../catalog.module.css";

export type TActiveFiltersProps = {
	chips: readonly TActiveChip[];
	clearHref: string;
};

const BROWSE = MARKETPLACE_MESSAGE.BROWSE;

export const ActiveFilters: FC<TActiveFiltersProps> = (props): ReactElement => (
	<div className={styles.active}>
		<ul className={styles.activeList} aria-label={BROWSE.ACTIVE_LABEL}>
			{A.map(
				props.chips,
				(chip: TActiveChip): ReactElement => (
					<li key={chip.href}>
						<Link
							href={chip.href}
							className={styles.activeChip}
							aria-label={BROWSE.REMOVE_FILTER(chip.label)}
							scroll={false}
						>
							{chip.label}
							<span className={styles.activeRemove} aria-hidden="true" />
						</Link>
					</li>
				),
			)}
		</ul>
		{A.length(props.chips) > 1 && (
			<Link href={props.clearHref} className={styles.clearLink} scroll={false}>
				{BROWSE.FILTERS_CLEAR}
			</Link>
		)}
	</div>
);
