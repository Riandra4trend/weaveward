import { type FC, type ReactElement, useId } from "react";
import type { TMarketplaceCustomerSummary } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { FieldRow } from "../../../_components/field-row";
import { StatusPill } from "../../../_components/status-pill";
import { formatDate } from "../../../_utils/format";
import { customerStatusLabel } from "../../../_utils/labels";
import { customerStatusTone } from "../../../_utils/status-tone";
import styles from "../../../marketplace-admin.module.css";
import { lastLoginText, verificationText } from "../../_utils/customer-view";

type TCustomerProfileProps = {
	customer: TMarketplaceCustomerSummary;
};

const M = MARKETPLACE_MESSAGE.ADMIN_CUSTOMERS;

export const CustomerProfile: FC<TCustomerProfileProps> = (
	props,
): ReactElement => {
	const titleId = useId();
	return (
		<section className={styles.panel} aria-labelledby={titleId}>
			<h2 id={titleId} className={styles.panelTitle}>
				{M.PROFILE_TITLE}
			</h2>
			<dl className={styles.fieldset}>
				<FieldRow label={M.LABEL_EMAIL}>
					<span className={styles.mono}>{props.customer.email}</span>
				</FieldRow>
				<FieldRow label={M.LABEL_NAME}>{props.customer.name}</FieldRow>
				<FieldRow label={M.LABEL_STATUS}>
					<StatusPill
						label={customerStatusLabel(props.customer.status)}
						tone={customerStatusTone(props.customer.status)}
					/>
				</FieldRow>
				<FieldRow label={M.LABEL_VERIFICATION}>
					{verificationText(props.customer)}
				</FieldRow>
				<FieldRow label={M.LABEL_LAST_LOGIN}>
					{lastLoginText(props.customer)}
				</FieldRow>
				<FieldRow label={M.LABEL_JOINED}>
					{formatDate(props.customer.createdAt)}
				</FieldRow>
			</dl>
		</section>
	);
};
