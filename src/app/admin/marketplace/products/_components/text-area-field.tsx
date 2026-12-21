"use client";

import type { ChangeEvent, FC, ReactElement } from "react";
import {
	FormField,
	type TFormFieldControl,
} from "../../_components/form-field";
import styles from "../../marketplace-admin.module.css";

type TTextAreaFieldProps = {
	label: string;
	value: string;
	onChange: (value: string) => void;
	error?: string | null;
	hint?: string;
	maxLength?: number;
	rows?: number;
};

export const TextAreaField: FC<TTextAreaFieldProps> = (props): ReactElement => (
	<FormField label={props.label} hint={props.hint} error={props.error}>
		{(field: TFormFieldControl): ReactElement => (
			<textarea
				id={field.id}
				className={styles.textarea}
				value={props.value}
				maxLength={props.maxLength}
				rows={props.rows}
				aria-invalid={field.invalid}
				aria-describedby={field.describedBy}
				onChange={(event: ChangeEvent<HTMLTextAreaElement>): void =>
					props.onChange(event.target.value)
				}
			/>
		)}
	</FormField>
);
