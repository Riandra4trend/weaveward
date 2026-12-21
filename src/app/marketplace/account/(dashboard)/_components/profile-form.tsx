"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { FormStatus } from "../../_components/form-status";
import { SubmitButton } from "../../_components/submit-button";
import { TextField } from "../../_components/text-field";
import {
	ACCOUNT_FIELD,
	ACCOUNT_FIELD_ID,
	AUTOCOMPLETE,
	INPUT_TYPE,
} from "../../_constants/account-dom";
import { useProfileForm } from "../../_hooks/use-profile-form";
import styles from "../sections.module.css";

export type TProfileFormProps = {
	name: string;
	email: string;
};

const AUTH = MARKETPLACE_MESSAGE.AUTH;
const SETTINGS = MARKETPLACE_MESSAGE.ACCOUNT_SETTINGS;

export const ProfileForm: FC<TProfileFormProps> = (props): ReactElement => {
	const form = useProfileForm(props.name);
	return (
		<form className={styles.form} onSubmit={form.submit} noValidate>
			<TextField
				id={ACCOUNT_FIELD_ID.NAME}
				label={AUTH.FIELD_NAME}
				type={INPUT_TYPE.TEXT}
				autoComplete={AUTOCOMPLETE.NAME}
				value={form.values.name}
				onChange={(value: string): void =>
					form.change(ACCOUNT_FIELD.NAME, value)
				}
				error={form.fieldError(ACCOUNT_FIELD.NAME)}
				disabled={form.pending}
				required
			/>
			<TextField
				id={ACCOUNT_FIELD_ID.EMAIL}
				label={AUTH.FIELD_EMAIL}
				type={INPUT_TYPE.EMAIL}
				autoComplete={AUTOCOMPLETE.EMAIL}
				value={props.email}
				onChange={(): void => undefined}
				error={null}
				hint={SETTINGS.PROFILE_EMAIL_HINT}
				readOnly
			/>
			<FormStatus
				error={form.error}
				success={form.succeeded ? AUTH.PROFILE_SAVED : null}
			/>
			<div className={styles.formActions}>
				<SubmitButton
					pending={form.pending}
					label={SETTINGS.PROFILE_SAVE}
					pendingLabel={SETTINGS.PROFILE_SAVING}
				/>
			</div>
		</form>
	);
};
