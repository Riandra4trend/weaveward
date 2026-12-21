"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_ACCOUNT_NOTICE,
	marketplaceNoticePath,
} from "@/shared/marketplace-account-routes";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import { FormStatus } from "../../_components/form-status";
import { PasswordField } from "../../_components/password-field";
import { SubmitButton } from "../../_components/submit-button";
import {
	ACCOUNT_FIELD,
	ACCOUNT_FIELD_ID,
	AUTOCOMPLETE,
} from "../../_constants/account-dom";
import { useResetForm } from "../../_hooks/use-reset-form";
import styles from "../auth.module.css";
import { AuthDone } from "./auth-done";
import { AuthHeading } from "./auth-heading";
import { AuthSwitch } from "./auth-switch";

export type TResetFormProps = {
	token: string;
};

const AUTH = MARKETPLACE_MESSAGE.AUTH;

export const ResetForm: FC<TResetFormProps> = (props): ReactElement => {
	const form = useResetForm(props.token);
	if (form.succeeded) {
		return (
			<AuthDone
				title={AUTH.RESET_DONE_TITLE}
				body={AUTH.RESET_DONE}
				linkLabel={AUTH.LOGIN_SUBMIT}
				href={marketplaceNoticePath(
					MARKETPLACE_PATH.ACCOUNT_LOGIN,
					MARKETPLACE_ACCOUNT_NOTICE.RESET,
				)}
			/>
		);
	}
	return (
		<>
			<AuthHeading
				title={AUTH.RESET_TITLE}
				description={AUTH.RESET_DESCRIPTION}
			/>
			<form className={styles.form} onSubmit={form.submit} noValidate>
				<PasswordField
					id={ACCOUNT_FIELD_ID.NEW_PASSWORD}
					label={AUTH.FIELD_NEW_PASSWORD}
					autoComplete={AUTOCOMPLETE.NEW_PASSWORD}
					value={form.values.password}
					onChange={(value: string): void =>
						form.change(ACCOUNT_FIELD.PASSWORD, value)
					}
					error={form.fieldError(ACCOUNT_FIELD.PASSWORD)}
					hint={AUTH.REGISTER_PASSWORD_HINT}
					disabled={form.pending}
				/>
				<FormStatus error={form.error} success={null} />
				<SubmitButton
					pending={form.pending}
					label={AUTH.RESET_SUBMIT}
					pendingLabel={AUTH.RESET_PENDING}
				/>
			</form>
			<AuthSwitch
				label={AUTH.RESET_REQUEST_NEW}
				href={MARKETPLACE_PATH.ACCOUNT_FORGOT}
			/>
		</>
	);
};
