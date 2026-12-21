import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TOrderView } from "@/lib/marketplace/checkout/order-view";
import { ORDER_STATUS } from "@/lib/marketplace/constants/order";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_ACCOUNT_SECTION,
	MARKETPLACE_PATH,
	marketplaceAccountPath,
} from "@/shared/marketplace-routes";
import type { TOrderActions } from "../_hooks/use-order-actions";
import { isOrderClosed } from "../_utils/order-copy";
import styles from "../order.module.css";

type TOrderActionsProps = {
	order: TOrderView;
	actions: TOrderActions;
};

const RECEIPT = MARKETPLACE_MESSAGE.RECEIPT;

export const OrderActions: FC<TOrderActionsProps> = (props): ReactElement => {
	const pending = props.order.status === ORDER_STATUS.PENDING;
	const paid = props.order.status === ORDER_STATUS.PAID;
	const canResume = pending && props.order.snapToken !== null;
	const needsNewCheckout =
		isOrderClosed(props.order.status) || (pending && !canResume);
	return (
		<div className={styles.actions}>
			{canResume ? (
				<button
					type="button"
					className="button button-primary"
					disabled={props.actions.opening}
					onClick={props.actions.payNow}
				>
					{RECEIPT.PAY_NOW}
				</button>
			) : null}
			{needsNewCheckout ? (
				<button
					type="button"
					className="button button-primary"
					onClick={props.actions.startNewCheckout}
				>
					{RECEIPT.NEW_CHECKOUT}
				</button>
			) : null}
			{paid && props.order.owned ? (
				<Link
					href={marketplaceAccountPath(MARKETPLACE_ACCOUNT_SECTION.DOWNLOADS)}
					className="button button-primary"
				>
					{RECEIPT.DOWNLOADS}
				</Link>
			) : null}
			{paid && !props.order.owned ? (
				<p className={styles.accountPrompt}>
					<span>{RECEIPT.ACCOUNT_PROMPT}</span>
					<Link href={MARKETPLACE_PATH.ACCOUNT_REGISTER}>
						{RECEIPT.ACCOUNT_CREATE}
					</Link>
				</p>
			) : null}
			{props.actions.error ? (
				<p className={styles.error} role="alert">
					{props.actions.error}
				</p>
			) : null}
		</div>
	);
};
