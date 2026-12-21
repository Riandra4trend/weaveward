import type { FC, ReactElement } from "react";
import styles from "../account.module.css";
import type { TAccountNotice } from "../_utils/account-notice";

export type TAccountNoticeProps = {
	notice: TAccountNotice;
};

export const AccountNotice: FC<TAccountNoticeProps> = (props): ReactElement => (
	<p role="status" className={styles.notice} data-tone={props.notice.tone}>
		{props.notice.message}
	</p>
);
