"use client";

import type { FC, ReactElement } from "react";
import { AlertMessage } from "../../_components/admin-alert";
import type { TAdminAlert } from "../../_utils/admin-alert";
import styles from "../marketplace-admin.module.css";

type TActionFeedbackProps = {
	error: TAdminAlert | null;
	success: string | null;
};

export const ActionFeedback: FC<TActionFeedbackProps> = (
	props,
): ReactElement => (
	<div aria-live="polite">
		{props.error ? (
			<p className={styles.alert} role="alert">
				<AlertMessage alert={props.error} />
			</p>
		) : null}
		{props.success ? (
			<p className={styles.success} role="status">
				{props.success}
			</p>
		) : null}
	</div>
);
