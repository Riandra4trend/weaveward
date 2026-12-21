import type { FC, ReactElement } from "react";
import styles from "../account.module.css";
import type { TStatusCopy } from "../_utils/account-labels";

export type TStatusBadgeProps = {
	status: TStatusCopy;
};

export const StatusBadge: FC<TStatusBadgeProps> = (props): ReactElement => (
	<span className={styles.badge} data-tone={props.status.tone}>
		<span className={styles.badgeDot} aria-hidden="true" />
		{props.status.label}
	</span>
);
