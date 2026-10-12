import type { FC, ReactElement } from "react";
import type { TTextFieldConfig } from "../_constants/form-fields";
import { invalidProps } from "../_utils/field-a11y";
import styles from "../contact.module.css";
import { FieldError } from "./field-error";
import { FieldLabel } from "./field-label";

export type TTextFieldProps = {
	config: TTextFieldConfig;
	error?: string;
};

export const TextField: FC<TTextFieldProps> = (props): ReactElement => (
	<div className={styles.field}>
		<FieldLabel
			htmlFor={props.config.name}
			label={props.config.label}
			required={props.config.required}
		/>
		<input
			id={props.config.name}
			name={props.config.name}
			type={props.config.type}
			autoComplete={props.config.autoComplete}
			placeholder={props.config.placeholder}
			required={props.config.required}
			minLength={props.config.minLength}
			maxLength={props.config.maxLength}
			{...invalidProps(props.config.name, props.error)}
		/>
		{props.error && <FieldError name={props.config.name} error={props.error} />}
	</div>
);
