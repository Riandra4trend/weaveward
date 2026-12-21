import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TMarketplaceEmailLog } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { StatusPill } from "../../_components/status-pill";
import { formatDateTime } from "../../_utils/format";
import { emailStatusLabel, emailTemplateLabel } from "../../_utils/labels";
import { emailStatusTone } from "../../_utils/status-tone";
import styles from "../../marketplace-admin.module.css";
import { attachmentSummary } from "../_utils/email-display";
import type { TOrderNumbers } from "../_utils/email-order-numbers";
import { OrderLink } from "./order-link";

type TEmailCardsProps = {
	items: readonly TMarketplaceEmailLog[];
	orderNumbers: TOrderNumbers;
};

const M = MARKETPLACE_MESSAGE.ADMIN_DELIVERIES;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const EmailCards: FC<TEmailCardsProps> = (props): ReactElement => (
	<ul className={styles.cards} aria-label={M.EMAILS_CAPTION}>
		{A.map(
			props.items,
			(email: TMarketplaceEmailLog): ReactElement => (
				<li className={styles.card} key={email.id}>
					<div className={styles.cardRow}>
						<strong>{emailTemplateLabel(email.template)}</strong>
						<StatusPill
							label={emailStatusLabel(email.status)}
							tone={emailStatusTone(email.status)}
						/>
					</div>
					<span>{email.subject}</span>
					<div className={styles.cardRow}>
						<span className={styles.muted}>{M.RECIPIENT}</span>
						<span>{email.recipient}</span>
					</div>
					<div className={styles.cardRow}>
						<span className={styles.muted}>{M.CREATED}</span>
						<span>{formatDateTime(email.createdAt)}</span>
					</div>
					<div className={styles.cardRow}>
						<span className={styles.muted}>{M.ATTACHMENTS}</span>
						<span>{attachmentSummary(email)}</span>
					</div>
					<div className={styles.cardRow}>
						<span className={styles.muted}>{M.ORDER}</span>
						<OrderLink
							orderNumber={
								email.orderId ? props.orderNumbers[email.orderId] : null
							}
						/>
					</div>
					<div className={styles.cardRow}>
						<span className={styles.muted}>{M.PROVIDER_ID}</span>
						<span className={styles.mono}>
							{email.providerId ?? SHELL.NONE}
						</span>
					</div>
					{email.error ? (
						<p className={styles.alert}>
							{M.ERROR}
							{SHELL.RESULT_SEPARATOR}
							{email.error}
						</p>
					) : null}
				</li>
			),
		)}
	</ul>
);
