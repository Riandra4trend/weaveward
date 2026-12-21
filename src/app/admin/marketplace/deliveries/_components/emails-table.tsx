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

type TEmailsTableProps = {
	items: readonly TMarketplaceEmailLog[];
	orderNumbers: TOrderNumbers;
};

const M = MARKETPLACE_MESSAGE.ADMIN_DELIVERIES;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const EmailsTable: FC<TEmailsTableProps> = (props): ReactElement => (
	<div className={`${styles.tableWrap} ${styles.responsive}`}>
		<table className={styles.table}>
			<caption className={styles.srOnly}>{M.EMAILS_CAPTION}</caption>
			<thead>
				<tr>
					<th scope="col">{M.CREATED}</th>
					<th scope="col">{M.RECIPIENT}</th>
					<th scope="col">{M.TEMPLATE}</th>
					<th scope="col">{M.SUBJECT}</th>
					<th scope="col">{SHELL.STATUS}</th>
					<th scope="col">{M.PROVIDER_ID}</th>
					<th scope="col">{M.ERROR}</th>
					<th scope="col">{M.ATTACHMENTS}</th>
					<th scope="col">{M.ORDER}</th>
				</tr>
			</thead>
			<tbody>
				{A.map(
					props.items,
					(email: TMarketplaceEmailLog): ReactElement => (
						<tr key={email.id}>
							<td className={styles.muted}>
								{formatDateTime(email.createdAt)}
							</td>
							<td>{email.recipient}</td>
							<td>{emailTemplateLabel(email.template)}</td>
							<td>{email.subject}</td>
							<td>
								<StatusPill
									label={emailStatusLabel(email.status)}
									tone={emailStatusTone(email.status)}
								/>
							</td>
							<td className={styles.mono}>{email.providerId ?? SHELL.NONE}</td>
							<td className={styles.muted}>{email.error ?? SHELL.NONE}</td>
							<td className={styles.muted}>{attachmentSummary(email)}</td>
							<td>
								<OrderLink
									orderNumber={
										email.orderId ? props.orderNumbers[email.orderId] : null
									}
								/>
							</td>
						</tr>
					),
				)}
			</tbody>
		</table>
	</div>
);
