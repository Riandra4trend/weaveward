import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TMarketplaceOrder } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { adminMarketplaceOrderPath } from "@/shared/marketplace-routes";
import { FieldRow } from "../../_components/field-row";
import { StatusPill } from "../../_components/status-pill";
import { formatDateTime, formatIdr } from "../../_utils/format";
import { orderStatusLabel } from "../../_utils/labels";
import { orderStatusTone } from "../../_utils/status-tone";
import styles from "../../marketplace-admin.module.css";

type TOrderCardsProps = {
	orders: readonly TMarketplaceOrder[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_ORDERS;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const OrderCards: FC<TOrderCardsProps> = (props): ReactElement => (
	<ul className={styles.cards} aria-label={M.LIST_LABEL}>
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
					<p className={styles.mono}>{order.email}</p>
					<dl className={styles.fieldset}>
						<FieldRow label={M.COLUMN_TOTAL}>
							{formatIdr(order.totalIdr)}
						</FieldRow>
						<FieldRow label={M.COLUMN_DISCOUNT_CODE}>
							{order.discountCode ?? SHELL.NONE}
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
);
