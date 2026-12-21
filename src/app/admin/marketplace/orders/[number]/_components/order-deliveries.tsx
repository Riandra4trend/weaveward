import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TMarketplaceDelivery } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { DetailSection } from "../../../_components/detail-section";
import { EmptyState } from "../../../_components/empty-state";
import { FieldRow } from "../../../_components/field-row";
import { StatusPill } from "../../../_components/status-pill";
import { formatDateTime, formatNumber } from "../../../_utils/format";
import { deliveryKindLabel, deliveryStatusLabel } from "../../../_utils/labels";
import { deliveryStatusTone } from "../../../_utils/status-tone";
import styles from "../../../marketplace-admin.module.css";
import { channelLabel } from "../_utils/order-detail";
import { DeliveryResendButton } from "./delivery-resend-button";

type TOrderDeliveriesProps = {
	orderNumber: string;
	deliveries: readonly TMarketplaceDelivery[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_ORDERS;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const OrderDeliveries: FC<TOrderDeliveriesProps> = (
	props,
): ReactElement => (
	<DetailSection title={M.DELIVERIES_TITLE} lead={M.DELIVERIES_LEAD}>
		{A.isEmpty(props.deliveries) ? (
			<div className={styles.panel}>
				<EmptyState
					title={M.DELIVERIES_EMPTY}
					description={M.DELIVERIES_EMPTY_DESCRIPTION}
				/>
			</div>
		) : (
			<>
				<div className={`${styles.tableWrap} ${styles.responsive}`}>
					<table className={styles.table}>
						<caption>{M.DELIVERIES_CAPTION}</caption>
						<thead>
							<tr>
								<th scope="col">{M.COLUMN_KIND}</th>
								<th scope="col">{M.COLUMN_CHANNEL}</th>
								<th scope="col">{M.COLUMN_STATUS}</th>
								<th scope="col" className={styles.numeric}>
									{M.COLUMN_ATTEMPTS}
								</th>
								<th scope="col">{M.COLUMN_LAST_ERROR}</th>
								<th scope="col">{M.COLUMN_LAST_ATTEMPT}</th>
								<th scope="col">{M.COLUMN_ACTION}</th>
							</tr>
						</thead>
						<tbody>
							{A.map(
								props.deliveries,
								(delivery: TMarketplaceDelivery): ReactElement => (
									<tr key={delivery.id}>
										<th scope="row">{deliveryKindLabel(delivery.kind)}</th>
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
										<td className={styles.mono}>
											{delivery.lastError ?? SHELL.NONE}
										</td>
										<td className={styles.muted}>
											{formatDateTime(delivery.lastAttemptAt)}
										</td>
										<td>
											<DeliveryResendButton
												orderNumber={props.orderNumber}
												delivery={delivery}
											/>
										</td>
									</tr>
								),
							)}
						</tbody>
					</table>
				</div>
				<ul className={styles.cards} aria-label={M.DELIVERIES_CAPTION}>
					{A.map(
						props.deliveries,
						(delivery: TMarketplaceDelivery): ReactElement => (
							<li key={delivery.id} className={styles.card}>
								<div className={styles.cardRow}>
									<strong>{deliveryKindLabel(delivery.kind)}</strong>
									<StatusPill
										label={deliveryStatusLabel(delivery.status)}
										tone={deliveryStatusTone(delivery.status)}
									/>
								</div>
								<dl className={styles.fieldset}>
									<FieldRow label={M.COLUMN_CHANNEL}>
										{channelLabel(delivery.channel)}
									</FieldRow>
									<FieldRow label={M.COLUMN_ATTEMPTS}>
										{formatNumber(delivery.attempts)}
									</FieldRow>
									<FieldRow label={M.COLUMN_LAST_ERROR}>
										{delivery.lastError ?? SHELL.NONE}
									</FieldRow>
									<FieldRow label={M.COLUMN_LAST_ATTEMPT}>
										{formatDateTime(delivery.lastAttemptAt)}
									</FieldRow>
								</dl>
								<DeliveryResendButton
									orderNumber={props.orderNumber}
									delivery={delivery}
								/>
							</li>
						),
					)}
				</ul>
			</>
		)}
	</DetailSection>
);
