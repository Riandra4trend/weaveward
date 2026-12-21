import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TMarketplaceEmailLog } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { DetailSection } from "../../../_components/detail-section";
import { EmptyState } from "../../../_components/empty-state";
import { FieldRow } from "../../../_components/field-row";
import { StatusPill } from "../../../_components/status-pill";
import { formatDateTime } from "../../../_utils/format";
import { emailStatusLabel, emailTemplateLabel } from "../../../_utils/labels";
import { emailStatusTone } from "../../../_utils/status-tone";
import styles from "../../../marketplace-admin.module.css";
import { attachmentsText } from "../_utils/order-detail";

type TOrderEmailsProps = {
	emails: readonly TMarketplaceEmailLog[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_ORDERS;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const OrderEmails: FC<TOrderEmailsProps> = (props): ReactElement => (
	<DetailSection title={M.EMAILS_TITLE} lead={M.EMAILS_LEAD}>
		{A.isEmpty(props.emails) ? (
			<div className={styles.panel}>
				<EmptyState title={M.EMAILS_EMPTY} />
			</div>
		) : (
			<ul className={styles.stack} aria-label={M.EMAILS_CAPTION}>
				{A.map(
					props.emails,
					(email: TMarketplaceEmailLog): ReactElement => (
						<li key={email.id} className={styles.card}>
							<div className={styles.cardRow}>
								<strong>{emailTemplateLabel(email.template)}</strong>
								<StatusPill
									label={emailStatusLabel(email.status)}
									tone={emailStatusTone(email.status)}
								/>
							</div>
							<p className={styles.muted}>{formatDateTime(email.createdAt)}</p>
							<dl className={styles.fieldset}>
								<FieldRow label={M.COLUMN_RECIPIENT}>
									<span className={styles.mono}>{email.recipient}</span>
								</FieldRow>
								<FieldRow label={M.COLUMN_SUBJECT}>{email.subject}</FieldRow>
								<FieldRow label={M.COLUMN_PROVIDER}>
									<span className={styles.mono}>
										{email.providerId ?? SHELL.EMPTY_VALUE}
									</span>
								</FieldRow>
								<FieldRow label={M.COLUMN_ERROR}>
									{email.error ?? SHELL.NONE}
								</FieldRow>
								<FieldRow label={M.COLUMN_ATTACHMENTS}>
									{attachmentsText(email)}
								</FieldRow>
							</dl>
						</li>
					),
				)}
			</ul>
		)}
	</DetailSection>
);
