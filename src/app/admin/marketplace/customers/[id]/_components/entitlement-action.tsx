import type { FC, ReactElement } from "react";
import { match } from "ts-pattern";
import type { TAdminEntitlement } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { REQUEST_METHOD } from "../../../../_constants/request";
import { ActionButton } from "../../../_components/action-button";
import { ReasonActionButton } from "../../../_components/reason-action-button";
import { BUTTON_TONE } from "../../../_constants/tone";
import styles from "../../../marketplace-admin.module.css";
import {
	canGrant,
	canRevoke,
	customerEntitlementPath,
	GRANT_BODY,
	REVOKE_BODY,
} from "../_utils/customer-detail";

type TEntitlementActionProps = {
	customerId: string;
	entitlement: TAdminEntitlement;
};

const M = MARKETPLACE_MESSAGE.ADMIN_CUSTOMERS;

export const EntitlementAction: FC<TEntitlementActionProps> = (
	props,
): ReactElement => {
	const path = customerEntitlementPath(props.customerId, props.entitlement.id);
	return match(props.entitlement)
		.when(
			canGrant,
			(): ReactElement => (
				<ActionButton
					label={M.GRANT}
					path={path}
					method={REQUEST_METHOD.POST}
					body={GRANT_BODY}
					success={M.GRANT_DONE}
					tone={BUTTON_TONE.PRIMARY}
				/>
			),
		)
		.when(
			canRevoke,
			(): ReactElement => (
				<ReasonActionButton
					label={M.REVOKE}
					path={path}
					method={REQUEST_METHOD.POST}
					body={REVOKE_BODY}
					title={M.REVOKE_TITLE}
					message={M.REVOKE_MESSAGE}
					reasonLabel={M.REVOKE_REASON_LABEL}
					reasonHint={M.REVOKE_REASON_HINT}
					success={M.REVOKE_DONE}
					tone={BUTTON_TONE.DANGER}
				/>
			),
		)
		.otherwise(
			(): ReactElement => <span className={styles.muted}>{M.NO_ACTION}</span>,
		);
};
