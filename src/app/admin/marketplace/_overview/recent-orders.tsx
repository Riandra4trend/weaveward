import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TMarketplaceOrder } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { adminMarketplaceOrderPath } from "@/shared/marketplace-routes";
import { EmptyState } from "../_components/empty-state";
import { StatusPill } from "../_components/status-pill";
import { formatDateTime, formatIdr } from "../_utils/format";
import { orderStatusLabel } from "../_utils/labels";
import { orderStatusTone } from "../_utils/status-tone";
import styles from "../marketplace-admin.module.css";
import { OVERVIEW_SECTION_ID } from "./section-ids";

type TRecentOrdersProps = {
	orders: readonly TMarketplaceOrder[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_OVERVIEW;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const RecentOrders: FC<TRecentOrdersProps> = (props): ReactElement => (
	<section
		className={styles.stack}
		aria-labelledby={OVERVIEW_SECTION_ID.RECENT}
	>
		<h2 className={styles.panelTitle} id={OVERVIEW_SECTION_ID.RECENT}>
			{M.RECENT_TITLE}
		</h2>
		{A.isEmpty(props.orders) ? (
			<div className={styles.panel}>
				<EmptyState
					title={M.RECENT_EMPTY_TITLE}
					description={M.RECENT_EMPTY_DESCRIPTION}
				/>
			</div>
		) : (
			<>
				<div className={`${styles.tableWrap} ${styles.responsive}`}>
					<table className={styles.table}>
						<caption className={styles.srOnly}>{M.RECENT_CAPTION}</caption>
						<thead>
							<tr>
								<th scope="col">{M.COLUMN_ORDER}</th>
								<th scope="col">{M.COLUMN_CUSTOMER}</th>
								<th scope="col">{SHELL.STATUS}</th>
								<th scope="col" className={styles.numeric}>
									{M.COLUMN_TOTAL}
								</th>
								<th scope="col">{M.COLUMN_CREATED}</th>
							</tr>
						</thead>
						<tbody>
							{A.map(
								props.orders,
								(order: TMarketplaceOrder): ReactElement => (
									<tr key={order.id}>
										<td>
											<Link
												className={`${styles.rowLink} ${styles.mono}`}
												href={adminMarketplaceOrderPath(order.orderNumber)}
											>
												{order.orderNumber}
											</Link>
										</td>
										<td>{order.email}</td>
										<td>
											<StatusPill
												label={orderStatusLabel(order.status)}
												tone={orderStatusTone(order.status)}
											/>
										</td>
										<td className={styles.numeric}>
											{formatIdr(order.totalIdr)}
										</td>
										<td className={styles.muted}>
											{formatDateTime(order.createdAt)}
										</td>
									</tr>
								),
							)}
						</tbody>
					</table>
				</div>
				<ul className={styles.cards} aria-label={M.RECENT_CAPTION}>
					{A.map(
						props.orders,
						(order: TMarketplaceOrder): ReactElement => (
							<li className={styles.card} key={order.id}>
								<div className={styles.cardRow}>
									<Link
										className={`${styles.rowLink} ${styles.mono}`}
										href={adminMarketplaceOrderPath(order.orderNumber)}
									>
										{order.orderNumber}
									</Link>
									<StatusPill
										label={orderStatusLabel(order.status)}
										tone={orderStatusTone(order.status)}
									/>
								</div>
								<div className={styles.cardRow}>
									<span className={styles.muted}>{order.email}</span>
									<strong>{formatIdr(order.totalIdr)}</strong>
								</div>
								<span className={styles.muted}>
									{formatDateTime(order.createdAt)}
								</span>
							</li>
						),
					)}
				</ul>
			</>
		)}
	</section>
);
