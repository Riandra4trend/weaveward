import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TRevenueDay } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { formatDate, formatIdr, formatNumber } from "../_utils/format";
import styles from "../marketplace-admin.module.css";

type TRevenueTableProps = {
	days: readonly TRevenueDay[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_OVERVIEW;

export const RevenueTable: FC<TRevenueTableProps> = (props): ReactElement => (
	<details className={styles.details}>
		<summary>{M.CHART_SHOW_DATA}</summary>
		<div className={styles.tableWrap}>
			<table className={styles.table}>
				<caption>{M.CHART_TABLE_CAPTION}</caption>
				<thead>
					<tr>
						<th scope="col">{M.CHART_DAY}</th>
						<th scope="col" className={styles.numeric}>
							{M.CHART_REVENUE}
						</th>
						<th scope="col" className={styles.numeric}>
							{M.CHART_ORDERS}
						</th>
					</tr>
				</thead>
				<tbody>
					{A.map(
						props.days,
						(day: TRevenueDay): ReactElement => (
							<tr key={day.dayStart}>
								<th scope="row">{formatDate(day.dayStart)}</th>
								<td className={styles.numeric}>{formatIdr(day.revenueIdr)}</td>
								<td className={styles.numeric}>{formatNumber(day.orders)}</td>
							</tr>
						),
					)}
				</tbody>
			</table>
		</div>
	</details>
);
