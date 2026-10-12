import type { FC, ReactElement } from "react";
import {
	MESSAGE_ROWS,
	type TMessageFieldConfig,
} from "../_constants/form-fields";
import { invalidProps } from "../_utils/field-a11y";
import styles from "../contact.module.css";
import { FieldError } from "./field-error";
import { FieldLabel } from "./field-label";

export type TMessageFieldProps = {
	config: TMessageFieldConfig;
	error?: string;
};

export const MessageField: FC<TMessageFieldProps> = (props): ReactElement => (
	<div className={styles.field}>
		<FieldLabel
			htmlFor={props.config.name}
			label={props.config.label}
			required
		/>
		<textarea
			id={props.config.name}
			name={props.config.name}
			rows={MESSAGE_ROWS}
			placeholder={props.config.placeholder}
			required
			minLength={props.config.minLength}
			maxLength={props.config.maxLength}
			{...invalidProps(props.config.name, props.error)}
		/>
		{props.error && <FieldError name={props.config.name} error={props.error} />}
		<small>{props.config.hint}</small>
	</div>
);
