"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import { FormStatus } from "../../_components/form-status";
import { SubmitButton } from "../../_components/submit-button";
import { TextField } from "../../_components/text-field";
import {
	ACCOUNT_FIELD,
	ACCOUNT_FIELD_ID,
	AUTOCOMPLETE,
	INPUT_TYPE,
} from "../../_constants/account-dom";
import { useForgotForm } from "../../_hooks/use-forgot-form";
import styles from "../auth.module.css";
import { AuthDone } from "./auth-done";
import { AuthHeading } from "./auth-heading";
import { AuthSwitch } from "./auth-switch";

const AUTH = MARKETPLACE_MESSAGE.AUTH;

export const ForgotForm: FC = (): ReactElement => {
	const form = useForgotForm();
	if (form.succeeded) {
		return (
			<AuthDone
				title={AUTH.FORGOT_DONE_TITLE}
				body={AUTH.FORGOT_ACCEPTED}
				linkLabel={AUTH.BACK_TO_LOGIN}
				href={MARKETPLACE_PATH.ACCOUNT_LOGIN}
			/>
		);
	}
	return (
		<>
			<AuthHeading
				title={AUTH.FORGOT_TITLE}
				description={AUTH.FORGOT_DESCRIPTION}
			/>
			<form className={styles.form} onSubmit={form.submit} noValidate>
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
				<FormStatus error={form.error} success={null} />
				<SubmitButton
					pending={form.pending}
					label={AUTH.FORGOT_SUBMIT}
					pendingLabel={AUTH.FORGOT_PENDING}
				/>
			</form>
			<AuthSwitch
				label={AUTH.BACK_TO_LOGIN}
				href={MARKETPLACE_PATH.ACCOUNT_LOGIN}
			/>
		</>
	);
};
