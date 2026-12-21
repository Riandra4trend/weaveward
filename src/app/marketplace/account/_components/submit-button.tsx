import type { FC, ReactElement } from "react";
import styles from "../account.module.css";

export type TSubmitButtonProps = {
	pending: boolean;
	label: string;
	pendingLabel: string;
	disabled?: boolean;
	danger?: boolean;
};

export const SubmitButton: FC<TSubmitButtonProps> = (props): ReactElement => (
	<button
		type="submit"
		className={props.danger ? styles.dangerButton : styles.primaryButton}
		disabled={props.pending || props.disabled}
		aria-busy={props.pending}
	>
		{props.pending ? props.pendingLabel : props.label}
	</button>
);
