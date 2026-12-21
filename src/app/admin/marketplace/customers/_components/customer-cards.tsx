import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TMarketplaceCustomerSummary } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { adminMarketplaceCustomerPath } from "@/shared/marketplace-routes";
import { FieldRow } from "../../_components/field-row";
import { StatusPill } from "../../_components/status-pill";
import { formatDate } from "../../_utils/format";
import { customerStatusLabel } from "../../_utils/labels";
import { customerStatusTone } from "../../_utils/status-tone";
import styles from "../../marketplace-admin.module.css";
import { lastLoginText, verifiedLabel } from "../_utils/customer-view";

type TCustomerCardsProps = {
	customers: readonly TMarketplaceCustomerSummary[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_CUSTOMERS;

export const CustomerCards: FC<TCustomerCardsProps> = (props): ReactElement => (
	<ul className={styles.cards} aria-label={M.LIST_LABEL}>
		{A.map(
			props.customers,
			(customer: TMarketplaceCustomerSummary): ReactElement => (
				<li key={customer.id} className={styles.card}>
					<div className={styles.cardRow}>
						<Link
							className={styles.rowLink}
							href={adminMarketplaceCustomerPath(customer.id)}
						>
							{customer.email}
						</Link>
						<StatusPill
							label={customerStatusLabel(customer.status)}
							tone={customerStatusTone(customer.status)}
						/>
					</div>
					<dl className={styles.fieldset}>
						<FieldRow label={M.COLUMN_NAME}>{customer.name}</FieldRow>
						<FieldRow label={M.COLUMN_VERIFIED}>
							{verifiedLabel(customer)}
						</FieldRow>
						<FieldRow label={M.COLUMN_LAST_LOGIN}>
							{lastLoginText(customer)}
						</FieldRow>
						<FieldRow label={M.COLUMN_JOINED}>
							{formatDate(customer.createdAt)}
						</FieldRow>
					</dl>
				</li>
			),
		)}
	</ul>
);
