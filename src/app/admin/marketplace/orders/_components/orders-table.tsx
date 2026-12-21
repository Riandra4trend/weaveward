import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TMarketplaceOrder } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { adminMarketplaceOrderPath } from "@/shared/marketplace-routes";
import { StatusPill } from "../../_components/status-pill";
import { formatDateTime, formatIdr } from "../../_utils/format";
import { orderStatusLabel } from "../../_utils/labels";
import { orderStatusTone } from "../../_utils/status-tone";
import styles from "../../marketplace-admin.module.css";

type TOrdersTableProps = {
	orders: readonly TMarketplaceOrder[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_ORDERS;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const OrdersTable: FC<TOrdersTableProps> = (props): ReactElement => (
	<div className={`${styles.tableWrap} ${styles.responsive}`}>
		<table className={styles.table}>
			<caption>{M.LIST_CAPTION}</caption>
			<thead>
				<tr>
					<th scope="col">{M.COLUMN_NUMBER}</th>
					<th scope="col">{M.COLUMN_EMAIL}</th>
					<th scope="col">{M.COLUMN_STATUS}</th>
					<th scope="col" className={styles.numeric}>
						{M.COLUMN_TOTAL}
					</th>
					<th scope="col">{M.COLUMN_DISCOUNT_CODE}</th>
					<th scope="col">{M.COLUMN_CREATED}</th>
					<th scope="col">{M.COLUMN_PAID}</th>
				</tr>
			</thead>
			<tbody>
				{A.map(
					props.orders,
					(order: TMarketplaceOrder): ReactElement => (
						<tr key={order.id}>
							<th scope="row">
								<Link
									className={`${styles.rowLink} ${styles.mono}`}
									href={adminMarketplaceOrderPath(order.orderNumber)}
								>
									{order.orderNumber}
								</Link>
							</th>
							<td>{order.email}</td>
							<td>
								<StatusPill
									label={orderStatusLabel(order.status)}
									tone={orderStatusTone(order.status)}
								/>
							</td>
							<td className={styles.numeric}>{formatIdr(order.totalIdr)}</td>
							<td className={styles.mono}>
								{order.discountCode ?? SHELL.NONE}
							</td>
							<td className={styles.muted}>
								{formatDateTime(order.createdAt)}
							</td>
							<td className={styles.muted}>{formatDateTime(order.paidAt)}</td>
						</tr>
					),
				)}
			</tbody>
		</table>
	</div>
);
