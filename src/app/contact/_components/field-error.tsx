import type { FC, ReactElement } from "react";
import { fieldErrorId } from "../_utils/field-a11y";
import styles from "../contact.module.css";

export type TFieldErrorProps = {
	name: string;
	error: string;
};

export const FieldError: FC<TFieldErrorProps> = (props): ReactElement => (
	<span id={fieldErrorId(props.name)} className={styles.fieldError}>
		{props.error}
	</span>
);
