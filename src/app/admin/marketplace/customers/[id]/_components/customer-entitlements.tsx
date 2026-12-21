import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TAdminEntitlement } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	adminMarketplaceOrderPath,
	adminMarketplaceProductPath,
} from "@/shared/marketplace-routes";
import { DetailSection } from "../../../_components/detail-section";
import { EmptyState } from "../../../_components/empty-state";
import { FieldRow } from "../../../_components/field-row";
import { StatusPill } from "../../../_components/status-pill";
import { formatDateTime } from "../../../_utils/format";
import {
	entitlementKindLabel,
	entitlementStatusLabel,
} from "../../../_utils/labels";
import { entitlementStatusTone } from "../../../_utils/status-tone";
import styles from "../../../marketplace-admin.module.css";
import { EntitlementAction } from "./entitlement-action";

type TCustomerEntitlementsProps = {
	customerId: string;
	entitlements: readonly TAdminEntitlement[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_CUSTOMERS;

export const CustomerEntitlements: FC<TCustomerEntitlementsProps> = (
	props,
): ReactElement => (
	<DetailSection title={M.ENTITLEMENTS_TITLE} lead={M.ENTITLEMENTS_LEAD}>
		{A.isEmpty(props.entitlements) ? (
			<div className={styles.panel}>
				<EmptyState
					title={M.ENTITLEMENTS_EMPTY}
					description={M.ENTITLEMENTS_EMPTY_DESCRIPTION}
				/>
			</div>
		) : (
			<>
				<div className={`${styles.tableWrap} ${styles.responsive}`}>
					<table className={styles.table}>
						<caption>{M.ENTITLEMENTS_CAPTION}</caption>
						<thead>
							<tr>
								<th scope="col">{M.COLUMN_PRODUCT}</th>
								<th scope="col">{M.COLUMN_KIND}</th>
								<th scope="col">{M.COLUMN_STATUS}</th>
								<th scope="col">{M.COLUMN_ORDER}</th>
								<th scope="col">{M.COLUMN_GRANTED}</th>
								<th scope="col">{M.COLUMN_REVOKED}</th>
								<th scope="col">{M.COLUMN_ACTION}</th>
							</tr>
						</thead>
						<tbody>
							{A.map(
								props.entitlements,
								(entitlement: TAdminEntitlement): ReactElement => (
									<tr key={entitlement.id}>
										<th scope="row">
											<Link
												className={styles.rowLink}
												href={adminMarketplaceProductPath(
													entitlement.productId,
												)}
											>
												{entitlement.productName}
											</Link>
										</th>
										<td>{entitlementKindLabel(entitlement.kind)}</td>
										<td>
											<StatusPill
												label={entitlementStatusLabel(entitlement.status)}
												tone={entitlementStatusTone(entitlement.status)}
											/>
										</td>
										<td>
											<Link
												className={`${styles.rowLink} ${styles.mono}`}
												href={adminMarketplaceOrderPath(
													entitlement.orderNumber,
												)}
											>
												{entitlement.orderNumber}
											</Link>
										</td>
										<td className={styles.muted}>
											{formatDateTime(entitlement.grantedAt)}
										</td>
										<td className={styles.muted}>
											{formatDateTime(entitlement.revokedAt)}
										</td>
										<td>
											<EntitlementAction
												customerId={props.customerId}
												entitlement={entitlement}
											/>
										</td>
									</tr>
								),
							)}
						</tbody>
					</table>
				</div>
				<ul className={styles.cards} aria-label={M.ENTITLEMENTS_CAPTION}>
					{A.map(
						props.entitlements,
						(entitlement: TAdminEntitlement): ReactElement => (
							<li key={entitlement.id} className={styles.card}>
								<div className={styles.cardRow}>
									<Link
										className={styles.rowLink}
										href={adminMarketplaceProductPath(entitlement.productId)}
									>
										{entitlement.productName}
									</Link>
									<StatusPill
										label={entitlementStatusLabel(entitlement.status)}
										tone={entitlementStatusTone(entitlement.status)}
									/>
								</div>
								<dl className={styles.fieldset}>
									<FieldRow label={M.COLUMN_KIND}>
										{entitlementKindLabel(entitlement.kind)}
									</FieldRow>
									<FieldRow label={M.COLUMN_ORDER}>
										<Link
											className={`${styles.rowLink} ${styles.mono}`}
											href={adminMarketplaceOrderPath(entitlement.orderNumber)}
										>
											{entitlement.orderNumber}
										</Link>
									</FieldRow>
									<FieldRow label={M.COLUMN_GRANTED}>
										{formatDateTime(entitlement.grantedAt)}
									</FieldRow>
									<FieldRow label={M.COLUMN_REVOKED}>
										{formatDateTime(entitlement.revokedAt)}
									</FieldRow>
								</dl>
								<EntitlementAction
									customerId={props.customerId}
									entitlement={entitlement}
								/>
							</li>
						),
					)}
				</ul>
			</>
		)}
	</DetailSection>
);
