import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TMarketplaceOrder } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { adminMarketplaceOrderPath } from "@/shared/marketplace-routes";
import { DetailSection } from "../../../_components/detail-section";
import { EmptyState } from "../../../_components/empty-state";
import { FieldRow } from "../../../_components/field-row";
import { StatusPill } from "../../../_components/status-pill";
import { formatDateTime, formatIdr } from "../../../_utils/format";
import { orderStatusLabel } from "../../../_utils/labels";
import { orderStatusTone } from "../../../_utils/status-tone";
import styles from "../../../marketplace-admin.module.css";

type TCustomerOrdersProps = {
	orders: readonly TMarketplaceOrder[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_CUSTOMERS;

export const CustomerOrders: FC<TCustomerOrdersProps> = (
	props,
): ReactElement => (
	<DetailSection title={M.ORDERS_TITLE}>
		{A.isEmpty(props.orders) ? (
			<div className={styles.panel}>
				<EmptyState title={M.ORDERS_EMPTY} />
			</div>
		) : (
			<>
				<div className={`${styles.tableWrap} ${styles.responsive}`}>
					<table className={styles.table}>
						<caption>{M.ORDERS_CAPTION}</caption>
						<thead>
							<tr>
								<th scope="col">{M.COLUMN_ORDER}</th>
								<th scope="col">{M.COLUMN_STATUS}</th>
								<th scope="col" className={styles.numeric}>
									{M.COLUMN_TOTAL}
								</th>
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
										<td className={styles.muted}>
											{formatDateTime(order.paidAt)}
										</td>
									</tr>
								),
							)}
						</tbody>
					</table>
				</div>
				<ul className={styles.cards} aria-label={M.ORDERS_CAPTION}>
					{A.map(
						props.orders,
						(order: TMarketplaceOrder): ReactElement => (
							<li key={order.id} className={styles.card}>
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
								<dl className={styles.fieldset}>
									<FieldRow label={M.COLUMN_TOTAL}>
										{formatIdr(order.totalIdr)}
									</FieldRow>
									<FieldRow label={M.COLUMN_CREATED}>
										{formatDateTime(order.createdAt)}
									</FieldRow>
									<FieldRow label={M.COLUMN_PAID}>
										{formatDateTime(order.paidAt)}
									</FieldRow>
								</dl>
							</li>
						),
					)}
				</ul>
			</>
		)}
	</DetailSection>
);
