"use client";

import type { FC, ReactElement } from "react";
import type { TOrderView } from "@/lib/marketplace/checkout/order-view";
import { ORDER_STATUS } from "@/lib/marketplace/constants/order";
import type { TSnapClientConfig } from "@/lib/marketplace/payments/config";
import { paymentTypeLabel } from "@/lib/marketplace/payments/payment-type-label";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { useOrderActions } from "../_hooks/use-order-actions";
import { useOrderStatus } from "../_hooks/use-order-status";
import { formatOrderDate, orderStatusCopy } from "../_utils/order-copy";
import styles from "../order.module.css";
import { OrderActions } from "./order-actions";
import { OrderItems } from "./order-items";
import { OrderTimeline } from "./order-timeline";

type TOrderDetailProps = {
	initial: TOrderView;
	accessToken: string | null;
	snap: TSnapClientConfig;
};

const RECEIPT = MARKETPLACE_MESSAGE.RECEIPT;

export const OrderDetail: FC<TOrderDetailProps> = (props): ReactElement => {
	const status = useOrderStatus(props.initial, props.accessToken);
	const actions = useOrderActions(status.order, props.snap, status.refresh);
	const order = status.order;
	const copy = orderStatusCopy(order);
	const pending = order.status === ORDER_STATUS.PENDING;
	return (
		<div className={styles.receipt}>
			<div className={styles.heading}>
				<div>
					<p className="eyebrow">{RECEIPT.EYEBROW}</p>
					<h1 className={styles.title}>{order.orderNumber}</h1>
					<p className={styles.placed}>
						{RECEIPT.PLACED_ON(formatOrderDate(order.createdAt))}
					</p>
				</div>
				<div className={styles.headingActions}>
					{order.status === ORDER_STATUS.PAID ? null : (
						<button
							type="button"
							className="button button-secondary"
							disabled={status.checking}
							onClick={status.refresh}
						>
							{status.checking ? RECEIPT.CHECKING : RECEIPT.REFRESH}
						</button>
					)}
					<button
						type="button"
						className="button button-secondary"
						onClick={(): void => window.print()}
					>
						{RECEIPT.PRINT}
					</button>
				</div>
			</div>
			<section
				className={styles.status}
				data-tone={copy.tone}
				aria-live="polite"
			>
				<h2 className={styles.statusHeadline}>{copy.headline}</h2>
				<p className={styles.statusBody}>{copy.body}</p>
				{pending ? (
					<p className={styles.statusHint}>{RECEIPT.AUTO_UPDATE}</p>
				) : null}
				{status.syncFailed ? (
					<p className={styles.statusHint}>{RECEIPT.SYNC_FAILED}</p>
				) : null}
				<OrderActions order={order} actions={actions} />
			</section>
			<OrderTimeline order={order} />
			<div className={styles.columns}>
				<OrderItems order={order} />
				<section className={styles.card}>
					<h2 className={styles.cardTitle}>{RECEIPT.DETAILS_TITLE}</h2>
					<dl className={styles.details}>
						<div>
							<dt>{RECEIPT.ORDER_NUMBER}</dt>
							<dd>{order.orderNumber}</dd>
						</div>
						<div>
							<dt>{RECEIPT.STATUS}</dt>
							<dd>{copy.payment}</dd>
						</div>
						<div>
							<dt>{RECEIPT.PAYMENT_METHOD}</dt>
							<dd>{paymentTypeLabel(order.paymentType)}</dd>
						</div>
						{order.paidAt === null ? null : (
							<div>
								<dt>{RECEIPT.PAID_AT}</dt>
								<dd>{formatOrderDate(order.paidAt)}</dd>
							</div>
						)}
						<div>
							<dt>{RECEIPT.EMAIL}</dt>
							<dd>{order.email}</dd>
						</div>
						<div>
							<dt>{RECEIPT.SELLER_LABEL}</dt>
							<dd>{RECEIPT.SELLER}</dd>
						</div>
					</dl>
				</section>
			</div>
		</div>
	);
};
