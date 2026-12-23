import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { formatIdr } from "@/components/marketplace/format-idr";
import type {
	TAccountPayment,
	TAccountPaymentEvent,
} from "@/lib/marketplace/account/types";
import {
	formatMarketplaceDate,
	formatMarketplaceDateTime,
} from "@/lib/marketplace/email/format";
import { paymentTypeLabel } from "@/lib/marketplace/payments/payment-type-label";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { marketplaceOrderPath } from "@/shared/marketplace-routes";
import { StatusBadge } from "../../_components/status-badge";
import { ORDER_STATUS_COPY } from "../../_utils/account-labels";
import { paymentEventCopy } from "../_utils/payment-events";
import styles from "../sections.module.css";

export type TPaymentCardProps = {
	payment: TAccountPayment;
};

const ORDERS = MARKETPLACE_MESSAGE.ACCOUNT_ORDERS;

export const PaymentCard: FC<TPaymentCardProps> = (props): ReactElement => {
	const payment = props.payment;
	return (
		<article className={styles.card}>
			<div className={styles.cardTop}>
				<Link
					href={marketplaceOrderPath(payment.orderNumber)}
					className={styles.orderNumber}
					aria-label={ORDERS.ORDER_VIEW_LABEL(payment.orderNumber)}
				>
					{payment.orderNumber}
				</Link>
				<StatusBadge status={ORDER_STATUS_COPY[payment.status]} />
			</div>
			<dl className={styles.facts}>
				<div>
					<dt>{ORDERS.PAYMENT_TOTAL}</dt>
					<dd className={styles.strong}>{formatIdr(payment.totalIdr)}</dd>
				</div>
				<div>
					<dt>{ORDERS.PAYMENT_METHOD}</dt>
					<dd>{paymentTypeLabel(payment.paymentType)}</dd>
				</div>
				<div>
					<dt>{ORDERS.PAYMENT_STARTED}</dt>
					<dd>{formatMarketplaceDate(payment.createdAt)}</dd>
				</div>
				<div>
					<dt>{ORDERS.PAYMENT_PAID}</dt>
					<dd>
						{payment.paidAt === null
							? ORDERS.PAYMENT_NOT_PAID
							: formatMarketplaceDateTime(payment.paidAt)}
					</dd>
				</div>
			</dl>
			<h3 className={styles.timelineTitle}>{ORDERS.PAYMENT_TIMELINE}</h3>
			{A.isEmpty(payment.events) ? (
				<p className={styles.sectionEmpty}>{ORDERS.PAYMENT_TIMELINE_EMPTY}</p>
			) : (
				<ol
					className={styles.timeline}
					aria-label={ORDERS.PAYMENT_TIMELINE_LABEL(payment.orderNumber)}
				>
					{A.map(
						payment.events,
						(event: TAccountPaymentEvent): ReactElement => {
							const copy = paymentEventCopy(event.transactionStatus);
							return (
								<li
									key={event.id}
									className={styles.timelineItem}
									data-tone={copy.tone}
								>
									<span className={styles.timelineDot} aria-hidden="true" />
									<span className={styles.timelineLabel}>{copy.label}</span>
									<span className={styles.timelineMeta}>
										<time dateTime={new Date(event.createdAt).toISOString()}>
											{formatMarketplaceDateTime(event.createdAt)}
										</time>
										{event.paymentType === null ? null : (
											<span>
												{ORDERS.EVENT_VIA(paymentTypeLabel(event.paymentType))}
											</span>
										)}
									</span>
								</li>
							);
						},
					)}
				</ol>
			)}
		</article>
	);
};
