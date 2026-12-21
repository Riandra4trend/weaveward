"use client";

import Link from "next/link";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import { AccountNotice } from "../../_components/account-notice";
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
import { useLoginForm } from "../../_hooks/use-login-form";
import type { TAccountNotice } from "../../_utils/account-notice";
import styles from "../auth.module.css";
import { AuthHeading } from "./auth-heading";
import { AuthSwitch } from "./auth-switch";

export type TLoginFormProps = {
	returnTo: string;
	notice: TAccountNotice | null;
};

const AUTH = MARKETPLACE_MESSAGE.AUTH;

export const LoginForm: FC<TLoginFormProps> = (props): ReactElement => {
	const form = useLoginForm(props.returnTo);
	return (
		<>
			<AuthHeading
				title={AUTH.LOGIN_TITLE}
				description={AUTH.LOGIN_DESCRIPTION}
			/>
			{props.notice ? <AccountNotice notice={props.notice} /> : null}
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
				<PasswordField
					id={ACCOUNT_FIELD_ID.PASSWORD}
					label={AUTH.FIELD_PASSWORD}
					autoComplete={AUTOCOMPLETE.CURRENT_PASSWORD}
					value={form.values.password}
					onChange={(value: string): void =>
						form.change(ACCOUNT_FIELD.PASSWORD, value)
					}
					error={form.fieldError(ACCOUNT_FIELD.PASSWORD)}
					disabled={form.pending}
				/>
				<Link
					href={MARKETPLACE_PATH.ACCOUNT_FORGOT}
					className={styles.inlineLink}
				>
					{AUTH.LOGIN_FORGOT_LINK}
				</Link>
				<FormStatus error={form.error} success={null} />
				<SubmitButton
					pending={form.pending}
					label={AUTH.LOGIN_SUBMIT}
					pendingLabel={AUTH.LOGIN_PENDING}
				/>
			</form>
			<AuthSwitch
				prompt={AUTH.LOGIN_NO_ACCOUNT}
				label={AUTH.LOGIN_REGISTER_LINK}
				href={MARKETPLACE_PATH.ACCOUNT_REGISTER}
			/>
		</>
	);
};
