import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TMarketplacePaymentEvent } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { DetailSection } from "../../../_components/detail-section";
import { EmptyState } from "../../../_components/empty-state";
import { FieldRow } from "../../../_components/field-row";
import { StatusPill } from "../../../_components/status-pill";
import { PILL_TONE } from "../../../_constants/tone";
import { formatDateTime } from "../../../_utils/format";
import styles from "../../../marketplace-admin.module.css";
import {
	grossAmountText,
	paymentOriginLabel,
	prettyJson,
} from "../_utils/order-detail";

type TPaymentEventsProps = {
	events: readonly TMarketplacePaymentEvent[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_ORDERS;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const PaymentEvents: FC<TPaymentEventsProps> = (props): ReactElement => (
	<DetailSection title={M.EVENTS_TITLE} lead={M.EVENTS_LEAD}>
		{A.isEmpty(props.events) ? (
			<div className={styles.panel}>
				<EmptyState
					title={M.EVENTS_EMPTY}
					description={M.EVENTS_EMPTY_DESCRIPTION}
				/>
			</div>
		) : (
			<ul className={styles.stack}>
				{A.map(
					props.events,
					(event: TMarketplacePaymentEvent): ReactElement => (
						<li key={event.id} className={styles.card}>
							<div className={styles.cardRow}>
								<strong>{paymentOriginLabel(event.origin)}</strong>
								<span className={styles.muted}>
									{formatDateTime(event.createdAt)}
								</span>
							</div>
							<dl className={styles.fieldset}>
								<FieldRow label={M.EVENT_TRANSACTION_STATUS}>
									{event.transactionStatus}
								</FieldRow>
								<FieldRow label={M.EVENT_FRAUD}>
									{event.fraudStatus ?? SHELL.EMPTY_VALUE}
								</FieldRow>
								<FieldRow label={M.EVENT_GROSS}>
									{grossAmountText(event.grossAmount)}
								</FieldRow>
								<FieldRow label={M.EVENT_SIGNATURE}>
									<StatusPill
										label={event.signatureValid ? SHELL.YES : SHELL.NO}
										tone={
											event.signatureValid
												? PILL_TONE.SUCCESS
												: PILL_TONE.DANGER
										}
									/>
								</FieldRow>
							</dl>
							<details className={styles.details}>
								<summary>{M.RAW_PAYLOAD}</summary>
								<pre className={styles.pre}>{prettyJson(event.rawJson)}</pre>
							</details>
						</li>
					),
				)}
			</ul>
		)}
	</DetailSection>
);
