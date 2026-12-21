"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { FormStatus } from "../../_components/form-status";
import { PasswordField } from "../../_components/password-field";
import { SubmitButton } from "../../_components/submit-button";
import {
	ACCOUNT_FIELD,
	ACCOUNT_FIELD_ID,
	AUTOCOMPLETE,
} from "../../_constants/account-dom";
import { usePasswordChangeForm } from "../../_hooks/use-password-change-form";
import styles from "../sections.module.css";

const AUTH = MARKETPLACE_MESSAGE.AUTH;
const SETTINGS = MARKETPLACE_MESSAGE.ACCOUNT_SETTINGS;

export const PasswordChangeForm: FC = (): ReactElement => {
	const form = usePasswordChangeForm();
	return (
		<form className={styles.form} onSubmit={form.submit} noValidate>
			<PasswordField
				id={ACCOUNT_FIELD_ID.CURRENT_PASSWORD}
				label={AUTH.FIELD_CURRENT_PASSWORD}
				autoComplete={AUTOCOMPLETE.CURRENT_PASSWORD}
				value={form.values.currentPassword}
				onChange={(value: string): void =>
					form.change(ACCOUNT_FIELD.CURRENT_PASSWORD, value)
				}
				error={form.fieldError(ACCOUNT_FIELD.CURRENT_PASSWORD)}
				disabled={form.pending}
			/>
			<PasswordField
				id={ACCOUNT_FIELD_ID.NEW_PASSWORD}
				label={AUTH.FIELD_NEW_PASSWORD}
				autoComplete={AUTOCOMPLETE.NEW_PASSWORD}
				value={form.values.newPassword}
				onChange={(value: string): void =>
					form.change(ACCOUNT_FIELD.NEW_PASSWORD, value)
				}
				error={form.fieldError(ACCOUNT_FIELD.NEW_PASSWORD)}
				hint={AUTH.REGISTER_PASSWORD_HINT}
				disabled={form.pending}
			/>
			<FormStatus
				error={form.error}
				success={form.succeeded ? AUTH.PASSWORD_CHANGED : null}
			/>
			<div className={styles.formActions}>
				<SubmitButton
					pending={form.pending}
					label={SETTINGS.PASSWORD_SUBMIT}
					pendingLabel={SETTINGS.PASSWORD_PENDING}
				/>
			</div>
		</form>
	);
};
