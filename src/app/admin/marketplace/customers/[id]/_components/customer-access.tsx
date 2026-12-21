import { type FC, type ReactElement, useId } from "react";
import type { TAdminCustomerDetail } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { REQUEST_METHOD } from "../../../../_constants/request";
import { ActionButton } from "../../../_components/action-button";
import { BUTTON_TONE } from "../../../_constants/tone";
import { fillTemplate } from "../../../_utils/format";
import styles from "../../../marketplace-admin.module.css";
import {
	customerPath,
	customerSessionsPath,
	statusBody,
	statusToggle,
} from "../_utils/customer-detail";

type TCustomerAccessProps = {
	detail: TAdminCustomerDetail;
};

const M = MARKETPLACE_MESSAGE.ADMIN_CUSTOMERS;

export const CustomerAccess: FC<TCustomerAccessProps> = (
	props,
): ReactElement => {
	const permissionsId = useId();
	const sessionsId = useId();
	const customerId = props.detail.customer.id;
	const toggle = statusToggle(props.detail.customer.status);
	return (
		<div className={styles.stack}>
			<section className={styles.panel} aria-labelledby={permissionsId}>
				<h2 id={permissionsId} className={styles.panelTitle}>
					{M.PERMISSIONS_TITLE}
				</h2>
				<p className={styles.panelLead}>{toggle.lead}</p>
				<ActionButton
					label={toggle.label}
					path={customerPath(customerId)}
					method={REQUEST_METHOD.PUT}
					body={statusBody(toggle)}
					success={toggle.success}
					tone={toggle.tone}
					confirm={{ title: toggle.title, message: toggle.message }}
				/>
			</section>
			<section className={styles.panel} aria-labelledby={sessionsId}>
				<h2 id={sessionsId} className={styles.panelTitle}>
					{M.SESSIONS_TITLE}
				</h2>
				<p className={styles.panelLead}>
					<strong>
						{fillTemplate(M.SESSIONS_COUNT, {
							count: props.detail.activeSessions,
						})}
					</strong>
					<br />
					{M.SESSIONS_LEAD}
				</p>
				<ActionButton
					label={M.SIGN_OUT}
					path={customerSessionsPath(customerId)}
					method={REQUEST_METHOD.DELETE}
					success={M.SIGN_OUT_DONE}
					tone={BUTTON_TONE.DANGER}
					confirm={{ title: M.SIGN_OUT_TITLE, message: M.SIGN_OUT_MESSAGE }}
				/>
			</section>
		</div>
	);
};
