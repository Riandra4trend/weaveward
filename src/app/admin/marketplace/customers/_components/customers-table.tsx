import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TMarketplaceCustomerSummary } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { adminMarketplaceCustomerPath } from "@/shared/marketplace-routes";
import { StatusPill } from "../../_components/status-pill";
import { formatDate } from "../../_utils/format";
import { customerStatusLabel } from "../../_utils/labels";
import { customerStatusTone } from "../../_utils/status-tone";
import styles from "../../marketplace-admin.module.css";
import {
	lastLoginText,
	verifiedLabel,
	verifiedTone,
} from "../_utils/customer-view";

type TCustomersTableProps = {
	customers: readonly TMarketplaceCustomerSummary[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_CUSTOMERS;

export const CustomersTable: FC<TCustomersTableProps> = (
	props,
): ReactElement => (
	<div className={`${styles.tableWrap} ${styles.responsive}`}>
		<table className={styles.table}>
			<caption>{M.LIST_CAPTION}</caption>
			<thead>
				<tr>
					<th scope="col">{M.COLUMN_EMAIL}</th>
					<th scope="col">{M.COLUMN_NAME}</th>
					<th scope="col">{M.COLUMN_STATUS}</th>
					<th scope="col">{M.COLUMN_VERIFIED}</th>
					<th scope="col">{M.COLUMN_LAST_LOGIN}</th>
					<th scope="col">{M.COLUMN_JOINED}</th>
				</tr>
			</thead>
			<tbody>
				{A.map(
					props.customers,
					(customer: TMarketplaceCustomerSummary): ReactElement => (
						<tr key={customer.id}>
							<th scope="row">
								<Link
									className={styles.rowLink}
									href={adminMarketplaceCustomerPath(customer.id)}
								>
									{customer.email}
								</Link>
							</th>
							<td>{customer.name}</td>
							<td>
								<StatusPill
									label={customerStatusLabel(customer.status)}
									tone={customerStatusTone(customer.status)}
								/>
							</td>
							<td>
								<StatusPill
									label={verifiedLabel(customer)}
									tone={verifiedTone(customer)}
								/>
							</td>
							<td className={styles.muted}>{lastLoginText(customer)}</td>
							<td className={styles.muted}>{formatDate(customer.createdAt)}</td>
						</tr>
					),
				)}
			</tbody>
		</table>
	</div>
);
