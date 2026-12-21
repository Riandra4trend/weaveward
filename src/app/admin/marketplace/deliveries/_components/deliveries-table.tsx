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

type TDeliveriesTableProps = {
	items: readonly TAdminDelivery[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_DELIVERIES;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const DeliveriesTable: FC<TDeliveriesTableProps> = (
	props,
): ReactElement => (
	<div className={`${styles.tableWrap} ${styles.responsive}`}>
		<table className={styles.table}>
			<caption className={styles.srOnly}>{M.DELIVERIES_CAPTION}</caption>
			<thead>
				<tr>
					<th scope="col">{M.KIND}</th>
					<th scope="col">{M.CHANNEL}</th>
					<th scope="col">{SHELL.STATUS}</th>
					<th scope="col" className={styles.numeric}>
						{M.ATTEMPTS}
					</th>
					<th scope="col">{M.LAST_ERROR}</th>
					<th scope="col">{M.ORDER}</th>
					<th scope="col">{M.RECIPIENT}</th>
					<th scope="col">{M.UPDATED}</th>
					<th scope="col">{M.ACTIONS}</th>
				</tr>
			</thead>
			<tbody>
				{A.map(
					props.items,
					(delivery: TAdminDelivery): ReactElement => (
						<tr key={delivery.id}>
							<td>{deliveryKindLabel(delivery.kind)}</td>
							<td>{channelLabel(delivery.channel)}</td>
							<td>
								<StatusPill
									label={deliveryStatusLabel(delivery.status)}
									tone={deliveryStatusTone(delivery.status)}
								/>
							</td>
							<td className={styles.numeric}>
								{formatNumber(delivery.attempts)}
							</td>
							<td className={styles.muted}>
								{delivery.lastError ?? SHELL.NONE}
							</td>
							<td>
								<OrderLink orderNumber={delivery.orderNumber} />
							</td>
							<td>{delivery.recipient ?? SHELL.EMPTY_VALUE}</td>
							<td className={styles.muted}>
								{formatDateTime(delivery.updatedAt)}
							</td>
							<td>
								<DeliveryRetry delivery={delivery} />
							</td>
						</tr>
					),
				)}
			</tbody>
		</table>
	</div>
);
