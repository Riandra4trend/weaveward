"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { INPUT_TYPE, type TAutocomplete } from "../_constants/account-dom";
import styles from "../account.module.css";
import { usePasswordVisibility } from "../_hooks/use-password-visibility";
import { fieldDescription } from "../_utils/field-description";

export type TPasswordFieldProps = {
	id: string;
	label: string;
	autoComplete: TAutocomplete;
	value: string;
	onChange: (value: string) => void;
	error: string | null;
	hint?: string;
	disabled?: boolean;
};

const AUTH = MARKETPLACE_MESSAGE.AUTH;

export const PasswordField: FC<TPasswordFieldProps> = (props): ReactElement => {
	const visibility = usePasswordVisibility();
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
			<div className={styles.passwordWrap}>
				<input
					id={props.id}
					className={styles.input}
					type={visibility.visible ? INPUT_TYPE.TEXT : INPUT_TYPE.PASSWORD}
					autoComplete={props.autoComplete}
					value={props.value}
					onChange={(event): void => props.onChange(event.target.value)}
					aria-invalid={props.error !== null}
					aria-describedby={description.describedBy}
					disabled={props.disabled}
					required
				/>
				<button
					type="button"
					className={styles.reveal}
					onClick={visibility.toggle}
					aria-label={
						visibility.visible ? AUTH.HIDE_PASSWORD : AUTH.SHOW_PASSWORD
					}
					aria-controls={props.id}
				>
					{visibility.visible ? AUTH.HIDE : AUTH.SHOW}
				</button>
			</div>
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
