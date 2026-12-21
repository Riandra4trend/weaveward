import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { formatIdr } from "@/components/marketplace/format-idr";
import { OPTION_LABEL } from "@/components/marketplace/option-labels";
import type { TAccountOrder } from "@/lib/marketplace/account/types";
import { formatMarketplaceDate } from "@/lib/marketplace/email/format";
import type { TMarketplaceOrderItem } from "@/lib/marketplace/schema/order";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { marketplaceOrderPath } from "@/shared/marketplace-routes";
import sharedStyles from "../../account.module.css";
import { StatusBadge } from "../../_components/status-badge";
import { ORDER_STATUS_COPY } from "../../_utils/account-labels";
import styles from "../sections.module.css";

export type TReceiptCardProps = {
	order: TAccountOrder;
};

const ORDERS = MARKETPLACE_MESSAGE.ACCOUNT_ORDERS;

export const ReceiptCard: FC<TReceiptCardProps> = (props): ReactElement => {
	const order = props.order;
	return (
		<article className={styles.card}>
			<div className={styles.cardTop}>
				<div className={styles.receiptHeading}>
					<h2 className={styles.orderNumber}>{order.orderNumber}</h2>
					<span className={styles.orderMeta}>
						{formatMarketplaceDate(order.paidAt ?? order.createdAt)}
					</span>
				</div>
				<StatusBadge status={ORDER_STATUS_COPY[order.status]} />
			</div>
			<ul
				className={styles.lines}
				aria-label={ORDERS.RECEIPT_LINES_LABEL(order.orderNumber)}
			>
				{A.map(
					order.items,
					(item: TMarketplaceOrderItem): ReactElement => (
						<li key={item.id} className={styles.line}>
							<div className={styles.lineText}>
								<span className={styles.lineName}>{item.productName}</span>
								<span className={styles.orderMeta}>
									{ORDERS.RECEIPT_LINE_DETAIL(
										OPTION_LABEL[item.option],
										item.licenseName,
									)}
								</span>
								<span className={styles.orderMeta}>
									{ORDERS.RECEIPT_QUANTITY(item.quantity)}
								</span>
							</div>
							<span className={styles.lineTotal}>
								{formatIdr(item.lineTotalIdr)}
							</span>
						</li>
					),
				)}
			</ul>
			<dl className={styles.totals}>
				<div>
					<dt>{ORDERS.RECEIPT_SUBTOTAL}</dt>
					<dd>{formatIdr(order.subtotalIdr)}</dd>
				</div>
				{order.discountIdr > 0 ? (
					<div>
						<dt>{ORDERS.RECEIPT_DISCOUNT}</dt>
						<dd>{formatIdr(-order.discountIdr)}</dd>
					</div>
				) : null}
				<div className={styles.grandTotal}>
					<dt>{ORDERS.RECEIPT_TOTAL}</dt>
					<dd>{formatIdr(order.totalIdr)}</dd>
				</div>
			</dl>
			<Link
				href={marketplaceOrderPath(order.orderNumber)}
				className={sharedStyles.secondaryButton}
				aria-label={ORDERS.RECEIPT_OPEN_LABEL(order.orderNumber)}
			>
				{ORDERS.RECEIPT_OPEN}
			</Link>
		</article>
	);
};
