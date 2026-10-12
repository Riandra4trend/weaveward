"use client";

import type { FC, ReactElement } from "react";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";
import type { TAdminAlert } from "../_utils/admin-alert";

export type TAlertMessageProps = {
	alert: TAdminAlert;
};

export const AlertMessage: FC<TAlertMessageProps> = (props): ReactElement => (
	<>
		{props.alert.message}
		{props.alert.reference ? (
			<span className={styles.reference}>
				{CMS_MESSAGE.SHARED.REFERENCE} <code>{props.alert.reference}</code>
			</span>
		) : null}
	</>
);

export const AdminAlert: FC<TAlertMessageProps> = (props): ReactElement => (
	<p className={styles.error} role="alert">
		<AlertMessage alert={props.alert} />
	</p>
);

export type TAdminNoticeProps = {
	notice: string;
};

export const AdminNotice: FC<TAdminNoticeProps> = (props): ReactElement => (
	<p className={styles.success} role="status">
		{props.notice}
	</p>
);
