import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TAdminDelivery } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { StatusPill } from "../../_components/status-pill";
import { formatDateTime, formatNumber } from "../../_utils/format";
import { deliveryKindLabel, deliveryStatusLabel } from "../../_utils/labels";
import { deliveryStatusTone } from "../../_utils/status-tone";
import styles from "../../marketplace-admin.module.css";
import { channelLabel } from "../_utils/delivery-display";
import { DeliveryRetry } from "./delivery-retry";
import { OrderLink } from "./order-link";

type TDeliveryCardsProps = {
	items: readonly TAdminDelivery[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_DELIVERIES;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const DeliveryCards: FC<TDeliveryCardsProps> = (props): ReactElement => (
	<ul className={styles.cards} aria-label={M.DELIVERIES_CAPTION}>
		{A.map(
			props.items,
			(delivery: TAdminDelivery): ReactElement => (
				<li className={styles.card} key={delivery.id}>
					<div className={styles.cardRow}>
						<strong>{deliveryKindLabel(delivery.kind)}</strong>
						<StatusPill
							label={deliveryStatusLabel(delivery.status)}
							tone={deliveryStatusTone(delivery.status)}
						/>
					</div>
					<div className={styles.cardRow}>
						<span className={styles.muted}>{M.ORDER}</span>
						<OrderLink orderNumber={delivery.orderNumber} />
					</div>
					<div className={styles.cardRow}>
						<span className={styles.muted}>{M.RECIPIENT}</span>
						<span>{delivery.recipient ?? SHELL.EMPTY_VALUE}</span>
					</div>
					<div className={styles.cardRow}>
						<span className={styles.muted}>{M.CHANNEL}</span>
						<span>{channelLabel(delivery.channel)}</span>
					</div>
					<div className={styles.cardRow}>
						<span className={styles.muted}>{M.ATTEMPTS}</span>
						<span>{formatNumber(delivery.attempts)}</span>
					</div>
					<div className={styles.cardRow}>
						<span className={styles.muted}>{M.UPDATED}</span>
						<span>{formatDateTime(delivery.updatedAt)}</span>
					</div>
					{delivery.lastError ? (
						<p className={styles.alert}>
							{M.LAST_ERROR}
							{SHELL.RESULT_SEPARATOR}
							{delivery.lastError}
						</p>
					) : null}
					<DeliveryRetry delivery={delivery} />
				</li>
			),
		)}
	</ul>
);
