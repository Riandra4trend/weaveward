"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import sharedStyles from "../../account.module.css";
import { FormStatus } from "../../_components/form-status";
import { PasswordField } from "../../_components/password-field";
import { SubmitButton } from "../../_components/submit-button";
import {
	ACCOUNT_FIELD,
	ACCOUNT_FIELD_ID,
	AUTOCOMPLETE,
} from "../../_constants/account-dom";
import { useDeletionForm } from "../../_hooks/use-deletion-form";
import { fieldDescription } from "../../_utils/field-description";
import styles from "../sections.module.css";

const AUTH = MARKETPLACE_MESSAGE.AUTH;
const SETTINGS = MARKETPLACE_MESSAGE.ACCOUNT_SETTINGS;
const REASON_MAX_LENGTH = 1000;
const REASON_ROWS = 3;

export const DeletionForm: FC = (): ReactElement => {
	const form = useDeletionForm();
	const reasonError = form.fieldError(ACCOUNT_FIELD.REASON);
	const reason = fieldDescription(
		ACCOUNT_FIELD_ID.REASON,
		true,
		reasonError !== null,
	);
	return (
		<form className={styles.form} onSubmit={form.submit} noValidate>
			<p className={styles.warningNote}>{SETTINGS.DELETE_DOWNLOADS_NOTE}</p>
			<PasswordField
				id={ACCOUNT_FIELD_ID.DELETE_PASSWORD}
				label={AUTH.FIELD_PASSWORD}
				autoComplete={AUTOCOMPLETE.CURRENT_PASSWORD}
				value={form.values.password}
				onChange={(value: string): void =>
					form.change(ACCOUNT_FIELD.PASSWORD, value)
				}
				error={form.fieldError(ACCOUNT_FIELD.PASSWORD)}
				hint={SETTINGS.DELETE_PASSWORD_HINT}
				disabled={form.pending}
			/>
			<div className={sharedStyles.field}>
				<label htmlFor={ACCOUNT_FIELD_ID.REASON} className={sharedStyles.label}>
					{SETTINGS.DELETE_REASON}
				</label>
				<textarea
					id={ACCOUNT_FIELD_ID.REASON}
					className={sharedStyles.textarea}
					rows={REASON_ROWS}
					maxLength={REASON_MAX_LENGTH}
					value={form.values.reason}
					onChange={(event): void =>
						form.change(ACCOUNT_FIELD.REASON, event.target.value)
					}
					aria-invalid={reasonError !== null}
					aria-describedby={reason.describedBy}
					disabled={form.pending}
				/>
				<p id={reason.hintId} className={sharedStyles.hint}>
					{SETTINGS.DELETE_REASON_HINT}
				</p>
				{reasonError !== null ? (
					<p id={reason.errorId} className={sharedStyles.fieldError}>
						{reasonError}
					</p>
				) : null}
			</div>
			<FormStatus
				error={form.error}
				success={form.succeeded ? AUTH.DELETION_REQUESTED : null}
			/>
			<div className={styles.formActions}>
				<SubmitButton
					pending={form.pending}
					label={SETTINGS.DELETE_SUBMIT}
					pendingLabel={SETTINGS.DELETE_PENDING}
					danger
				/>
			</div>
		</form>
	);
};
