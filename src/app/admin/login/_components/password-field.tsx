"use client";

import type { FC, ReactElement } from "react";
import { CMS_MESSAGE } from "@/messages";
import styles from "../../admin.module.css";
import {
	EDITOR_FIELD_ID,
	INPUT_TYPE,
	PASSWORD_AUTOCOMPLETE,
} from "../../_constants/editor-dom";
import type { TLoginForm } from "../_hooks/use-login-form";

export type TPasswordFieldProps = {
	form: TLoginForm;
};

export const PasswordField: FC<TPasswordFieldProps> = (props): ReactElement => (
	<>
		<label htmlFor={EDITOR_FIELD_ID.PASSWORD}>
			{CMS_MESSAGE.LOGIN.PASSWORD_LABEL}
		</label>
		<div className={styles.passwordField}>
			<input
				id={EDITOR_FIELD_ID.PASSWORD}
				type={props.form.showPassword ? INPUT_TYPE.TEXT : INPUT_TYPE.PASSWORD}
				autoComplete={PASSWORD_AUTOCOMPLETE}
				required
				value={props.form.password}
				onChange={(event): void =>
					props.form.changePassword(event.target.value)
				}
				disabled={props.form.locked}
			/>
			<button
				type="button"
				onClick={props.form.togglePassword}
				aria-label={
					props.form.showPassword
						? CMS_MESSAGE.LOGIN.HIDE_PASSWORD_LABEL
						: CMS_MESSAGE.LOGIN.SHOW_PASSWORD_LABEL
				}
			>
				{props.form.showPassword
					? CMS_MESSAGE.LOGIN.HIDE_PASSWORD
					: CMS_MESSAGE.LOGIN.SHOW_PASSWORD}
			</button>
		</div>
	</>
);
