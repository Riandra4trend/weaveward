import Link from "next/link";
import { type FC, type ReactElement, useId } from "react";
import type { TMarketplaceOrder } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { adminMarketplaceCustomerPath } from "@/shared/marketplace-routes";
import { FieldRow } from "../../../_components/field-row";
import { StatusPill } from "../../../_components/status-pill";
import { formatDateTime } from "../../../_utils/format";
import { orderStatusLabel } from "../../../_utils/labels";
import { orderStatusTone } from "../../../_utils/status-tone";
import styles from "../../../marketplace-admin.module.css";

type TOrderSummaryProps = {
	order: TMarketplaceOrder;
};

const M = MARKETPLACE_MESSAGE.ADMIN_ORDERS;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const OrderSummary: FC<TOrderSummaryProps> = (props): ReactElement => {
	const summaryId = useId();
	const paymentId = useId();
	return (
		<div className={styles.grid2}>
			<section className={styles.panel} aria-labelledby={summaryId}>
				<h2 id={summaryId} className={styles.panelTitle}>
					{M.SUMMARY_TITLE}
				</h2>
				<dl className={styles.fieldset}>
					<FieldRow label={M.LABEL_STATUS}>
						<StatusPill
							label={orderStatusLabel(props.order.status)}
							tone={orderStatusTone(props.order.status)}
						/>
					</FieldRow>
					<FieldRow label={M.LABEL_EMAIL}>
						<span className={styles.mono}>{props.order.email}</span>
					</FieldRow>
					<FieldRow label={M.LABEL_ACCOUNT}>
						{props.order.customerId ? (
							<Link
								className={styles.buttonGhost}
								href={adminMarketplaceCustomerPath(props.order.customerId)}
							>
								{M.VIEW_CUSTOMER}
							</Link>
						) : (
							<span className={styles.muted}>{M.GUEST_CHECKOUT}</span>
						)}
					</FieldRow>
					<FieldRow label={M.LABEL_CREATED}>
						{formatDateTime(props.order.createdAt)}
					</FieldRow>
					<FieldRow label={M.LABEL_PAID}>
						{formatDateTime(props.order.paidAt)}
					</FieldRow>
				</dl>
			</section>
			<section className={styles.panel} aria-labelledby={paymentId}>
				<h2 id={paymentId} className={styles.panelTitle}>
					{M.PAYMENT_TITLE}
				</h2>
				<dl className={styles.fieldset}>
					<FieldRow label={M.LABEL_PAYMENT_TYPE}>
						{props.order.paymentType ?? SHELL.EMPTY_VALUE}
					</FieldRow>
					<FieldRow label={M.LABEL_TRANSACTION_ID}>
						<span className={styles.mono}>
							{props.order.midtransTransactionId ?? SHELL.EMPTY_VALUE}
						</span>
					</FieldRow>
					<FieldRow label={M.LABEL_TRANSACTION_STATUS}>
						{props.order.midtransTransactionStatus ?? SHELL.EMPTY_VALUE}
					</FieldRow>
					<FieldRow label={M.LABEL_FRAUD_STATUS}>
						{props.order.midtransFraudStatus ?? SHELL.EMPTY_VALUE}
					</FieldRow>
				</dl>
			</section>
		</div>
	);
};
