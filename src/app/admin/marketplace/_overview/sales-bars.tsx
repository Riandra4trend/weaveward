import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { EmptyState } from "../_components/empty-state";
import { fillTemplate, formatIdr, formatNumber } from "../_utils/format";
import styles from "../marketplace-admin.module.css";
import type { TBarRow } from "./sales-rows";

type TSalesBarsProps = {
	id: string;
	title: string;
	rows: readonly TBarRow[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_OVERVIEW;

export const SalesBars: FC<TSalesBarsProps> = (props): ReactElement => (
	<section className={styles.panel} aria-labelledby={props.id}>
		<h2 className={styles.panelTitle} id={props.id}>
			{props.title}
		</h2>
		<p className={styles.panelLead}>{M.BEFORE_DISCOUNTS}</p>
		{A.isEmpty(props.rows) ? (
			<EmptyState
				title={M.NO_SALES_TITLE}
				description={M.NO_SALES_DESCRIPTION}
			/>
		) : (
			<ul className={styles.bars}>
				{A.map(
					props.rows,
					(row: TBarRow): ReactElement => (
						<li className={styles.barRow} key={row.key}>
							<div>
								<strong>{row.label}</strong>
								<span>{formatIdr(row.revenueIdr)}</span>
							</div>
							<div className={styles.barTrack} aria-hidden="true">
								<div
									className={styles.barFill}
									style={{ width: `${row.percent}%` }}
								/>
							</div>
							<span className={styles.muted}>
								{fillTemplate(M.BAR_UNITS, { units: formatNumber(row.units) })}
								{MARKETPLACE_MESSAGE.ADMIN.RESULT_SEPARATOR}
								{fillTemplate(M.BAR_SHARE, { percent: row.percent })}
							</span>
						</li>
					),
				)}
			</ul>
		)}
	</section>
);
