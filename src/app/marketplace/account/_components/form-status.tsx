import type { FC, ReactElement } from "react";
import styles from "../account.module.css";

export type TFormStatusProps = {
	error: string | null;
	success: string | null;
};

export const FormStatus: FC<TFormStatusProps> = (props): ReactElement => (
	<div className={styles.formStatus} aria-live="polite" aria-atomic="true">
		{props.error !== null ? (
			<p role="alert" className={styles.alertError}>
				{props.error}
			</p>
		) : null}
		{props.error === null && props.success !== null ? (
			<p className={styles.alertSuccess}>{props.success}</p>
		) : null}
	</div>
);
