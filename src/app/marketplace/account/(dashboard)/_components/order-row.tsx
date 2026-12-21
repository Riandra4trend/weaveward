import Link from "next/link";
import type { FC, ReactElement } from "react";
import { formatIdr } from "@/components/marketplace/format-idr";
import type { TAccountOrder } from "@/lib/marketplace/account/types";
import { formatMarketplaceDate } from "@/lib/marketplace/email/format";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { marketplaceOrderPath } from "@/shared/marketplace-routes";
import sharedStyles from "../../account.module.css";
import { StatusBadge } from "../../_components/status-badge";
import { ORDER_STATUS_COPY } from "../../_utils/account-labels";
import { orderSummary } from "../_utils/order-summary";
import styles from "../sections.module.css";

export type TOrderRowProps = {
	order: TAccountOrder;
};

const ORDERS = MARKETPLACE_MESSAGE.ACCOUNT_ORDERS;

export const OrderRow: FC<TOrderRowProps> = (props): ReactElement => {
	const summary = orderSummary(props.order);
	const href = marketplaceOrderPath(props.order.orderNumber);
	return (
		<li className={styles.orderRow}>
			<div className={styles.orderMain}>
				<div className={styles.orderTop}>
					<span className={styles.orderNumber}>{props.order.orderNumber}</span>
					<StatusBadge status={ORDER_STATUS_COPY[props.order.status]} />
				</div>
				<p className={styles.orderHeadline}>{summary.headline}</p>
				<p className={styles.orderMeta}>
					<span>
						{ORDERS.ORDER_PLACED(formatMarketplaceDate(props.order.createdAt))}
					</span>
					<span>{summary.count}</span>
				</p>
			</div>
			<div className={styles.orderSide}>
				<p className={styles.orderTotal}>
					<span className={styles.orderTotalLabel}>{ORDERS.ORDER_TOTAL}</span>
					{formatIdr(props.order.totalIdr)}
				</p>
				<div className={styles.orderActions}>
					{summary.awaitingPayment ? (
						<Link
							href={href}
							className={sharedStyles.primaryButton}
							aria-label={ORDERS.ORDER_COMPLETE_PAYMENT_LABEL(
								props.order.orderNumber,
							)}
						>
							{ORDERS.ORDER_COMPLETE_PAYMENT}
						</Link>
					) : null}
					<Link
						href={href}
						className={sharedStyles.secondaryButton}
						aria-label={ORDERS.ORDER_VIEW_LABEL(props.order.orderNumber)}
					>
						{ORDERS.ORDER_VIEW}
					</Link>
				</div>
			</div>
		</li>
	);
};
