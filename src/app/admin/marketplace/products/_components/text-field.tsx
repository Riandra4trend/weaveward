"use client";

import type {
	ChangeEvent,
	FC,
	HTMLInputTypeAttribute,
	ReactElement,
} from "react";
import {
	FormField,
	type TFormFieldControl,
} from "../../_components/form-field";
import styles from "../../marketplace-admin.module.css";
import { INPUT_TYPE, type TInputMode } from "../_constants/input";

type TTextFieldProps = {
	label: string;
	value: string;
	onChange: (value: string) => void;
	error?: string | null;
	hint?: string;
	prefix?: string;
	placeholder?: string;
	type?: HTMLInputTypeAttribute;
	inputMode?: TInputMode;
	required?: boolean;
	maxLength?: number;
	min?: number;
	spellCheck?: boolean;
};

export const TextField: FC<TTextFieldProps> = (props): ReactElement => (
	<FormField
		label={props.label}
		hint={props.hint}
		error={props.error}
		prefix={props.prefix}
	>
		{(field: TFormFieldControl): ReactElement => (
			<input
				id={field.id}
				className={styles.input}
				type={props.type ?? INPUT_TYPE.TEXT}
				inputMode={props.inputMode}
				value={props.value}
				placeholder={props.placeholder}
				required={props.required}
				maxLength={props.maxLength}
				min={props.min}
				spellCheck={props.spellCheck}
				aria-invalid={field.invalid}
				aria-describedby={field.describedBy}
				onChange={(event: ChangeEvent<HTMLInputElement>): void =>
					props.onChange(event.target.value)
				}
			/>
		)}
	</FormField>
);
