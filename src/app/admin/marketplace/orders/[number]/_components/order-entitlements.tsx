import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TMarketplaceEntitlement } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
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

type TOrderEntitlementsProps = {
	entitlements: readonly TMarketplaceEntitlement[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_ORDERS;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const OrderEntitlements: FC<TOrderEntitlementsProps> = (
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
								<th scope="col">{M.COLUMN_KIND}</th>
								<th scope="col">{M.COLUMN_STATUS}</th>
								<th scope="col">{M.COLUMN_GRANTED}</th>
								<th scope="col">{M.COLUMN_REVOKED}</th>
								<th scope="col">{M.COLUMN_REASON}</th>
							</tr>
						</thead>
						<tbody>
							{A.map(
								props.entitlements,
								(entitlement: TMarketplaceEntitlement): ReactElement => (
									<tr key={entitlement.id}>
										<th scope="row">
											{entitlementKindLabel(entitlement.kind)}
										</th>
										<td>
											<StatusPill
												label={entitlementStatusLabel(entitlement.status)}
												tone={entitlementStatusTone(entitlement.status)}
											/>
										</td>
										<td>{formatDateTime(entitlement.grantedAt)}</td>
										<td>{formatDateTime(entitlement.revokedAt)}</td>
										<td>{entitlement.revokeReason ?? SHELL.NONE}</td>
									</tr>
								),
							)}
						</tbody>
					</table>
				</div>
				<ul className={styles.cards} aria-label={M.ENTITLEMENTS_CAPTION}>
					{A.map(
						props.entitlements,
						(entitlement: TMarketplaceEntitlement): ReactElement => (
							<li key={entitlement.id} className={styles.card}>
								<div className={styles.cardRow}>
									<strong>{entitlementKindLabel(entitlement.kind)}</strong>
									<StatusPill
										label={entitlementStatusLabel(entitlement.status)}
										tone={entitlementStatusTone(entitlement.status)}
									/>
								</div>
								<dl className={styles.fieldset}>
									<FieldRow label={M.COLUMN_GRANTED}>
										{formatDateTime(entitlement.grantedAt)}
									</FieldRow>
									<FieldRow label={M.COLUMN_REVOKED}>
										{formatDateTime(entitlement.revokedAt)}
									</FieldRow>
									<FieldRow label={M.COLUMN_REASON}>
										{entitlement.revokeReason ?? SHELL.NONE}
									</FieldRow>
								</dl>
							</li>
						),
					)}
				</ul>
			</>
		)}
	</DetailSection>
);
