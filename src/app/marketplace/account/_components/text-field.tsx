"use client";

import type { FC, ReactElement } from "react";
import type { TAutocomplete, TInputType } from "../_constants/account-dom";
import styles from "../account.module.css";
import { fieldDescription } from "../_utils/field-description";

export type TTextFieldProps = {
	id: string;
	label: string;
	type: TInputType;
	autoComplete: TAutocomplete;
	value: string;
	onChange: (value: string) => void;
	error: string | null;
	hint?: string;
	disabled?: boolean;
	required?: boolean;
	readOnly?: boolean;
	maxLength?: number;
};

export const TextField: FC<TTextFieldProps> = (props): ReactElement => {
	const description = fieldDescription(
		props.id,
		props.hint !== undefined,
		props.error !== null,
	);
	return (
		<div className={styles.field}>
			<label htmlFor={props.id} className={styles.label}>
				{props.label}
			</label>
			<input
				id={props.id}
				className={styles.input}
				type={props.type}
				autoComplete={props.autoComplete}
				value={props.value}
				onChange={(event): void => props.onChange(event.target.value)}
				aria-invalid={props.error !== null}
				aria-describedby={description.describedBy}
				disabled={props.disabled}
				required={props.required}
				readOnly={props.readOnly}
				maxLength={props.maxLength}
			/>
			{props.hint !== undefined ? (
				<p id={description.hintId} className={styles.hint}>
					{props.hint}
				</p>
			) : null}
			{props.error !== null ? (
				<p id={description.errorId} className={styles.fieldError}>
					{props.error}
				</p>
			) : null}
		</div>
	);
};
