"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import { FormStatus } from "../../_components/form-status";
import { PasswordField } from "../../_components/password-field";
import { SubmitButton } from "../../_components/submit-button";
import { TextField } from "../../_components/text-field";
import {
	ACCOUNT_FIELD,
	ACCOUNT_FIELD_ID,
	AUTOCOMPLETE,
	INPUT_TYPE,
} from "../../_constants/account-dom";
import { useRegisterForm } from "../../_hooks/use-register-form";
import styles from "../auth.module.css";
import { AuthDone } from "./auth-done";
import { AuthHeading } from "./auth-heading";
import { AuthSwitch } from "./auth-switch";
import { ConsentField } from "./consent-field";

const AUTH = MARKETPLACE_MESSAGE.AUTH;

export const RegisterForm: FC = (): ReactElement => {
	const form = useRegisterForm();
	if (form.succeeded) {
		return (
			<AuthDone
				title={AUTH.REGISTER_DONE_TITLE}
				body={AUTH.REGISTER_ACCEPTED}
				linkLabel={AUTH.REGISTER_LOGIN_LINK}
				href={MARKETPLACE_PATH.ACCOUNT_LOGIN}
			/>
		);
	}
	return (
		<>
			<AuthHeading
				title={AUTH.REGISTER_TITLE}
				description={AUTH.REGISTER_DESCRIPTION}
			/>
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
					value={form.values.email}
					onChange={(value: string): void =>
						form.change(ACCOUNT_FIELD.EMAIL, value)
					}
					error={form.fieldError(ACCOUNT_FIELD.EMAIL)}
					disabled={form.pending}
					required
				/>
				<PasswordField
					id={ACCOUNT_FIELD_ID.PASSWORD}
					label={AUTH.FIELD_PASSWORD}
					autoComplete={AUTOCOMPLETE.NEW_PASSWORD}
					value={form.values.password}
					onChange={(value: string): void =>
						form.change(ACCOUNT_FIELD.PASSWORD, value)
					}
					error={form.fieldError(ACCOUNT_FIELD.PASSWORD)}
					hint={AUTH.REGISTER_PASSWORD_HINT}
					disabled={form.pending}
				/>
				<ConsentField
					checked={form.values.consent}
					onChange={(checked: boolean): void =>
						form.change(ACCOUNT_FIELD.CONSENT, checked)
					}
					error={form.fieldError(ACCOUNT_FIELD.CONSENT)}
					disabled={form.pending}
				/>
				<FormStatus error={form.error} success={null} />
				<SubmitButton
					pending={form.pending}
					label={AUTH.REGISTER_SUBMIT}
					pendingLabel={AUTH.REGISTER_PENDING}
				/>
			</form>
			<AuthSwitch
				prompt={AUTH.REGISTER_HAVE_ACCOUNT}
				label={AUTH.REGISTER_LOGIN_LINK}
				href={MARKETPLACE_PATH.ACCOUNT_LOGIN}
			/>
		</>
	);
};
