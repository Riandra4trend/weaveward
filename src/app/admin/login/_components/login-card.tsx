"use client";

import Link from "next/link";
import type { FC, ReactElement } from "react";
import { CMS_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import styles from "../../admin.module.css";
import { AdminAlert } from "../../_components/admin-alert";
import type { TLoginForm } from "../_hooks/use-login-form";
import { PasswordField } from "./password-field";

export type TLoginCardProps = {
	form: TLoginForm;
};

export const LoginCard: FC<TLoginCardProps> = (props): ReactElement => (
	<form className={styles.loginCard} onSubmit={props.form.signIn}>
		<p className={styles.eyebrow}>{CMS_MESSAGE.LOGIN.CARD_EYEBROW}</p>
		<h2>{CMS_MESSAGE.LOGIN.CARD_TITLE}</h2>
		<p className={styles.help}>{CMS_MESSAGE.LOGIN.CARD_HELP}</p>
		{props.form.configured === false ? (
			<div className={styles.notice}>
				{CMS_MESSAGE.LOGIN.SETUP_BEFORE}
				<code>{CMS_MESSAGE.LOGIN.SETUP_COMMAND}</code>
				{CMS_MESSAGE.LOGIN.SETUP_AFTER}
			</div>
		) : null}
		<PasswordField form={props.form} />
		{props.form.error ? <AdminAlert alert={props.form.error} /> : null}
		<button
			type="submit"
			className={styles.primaryButton}
			disabled={props.form.locked}
		>
			{props.form.pending
				? CMS_MESSAGE.LOGIN.SIGNING_IN
				: CMS_MESSAGE.LOGIN.SIGN_IN}
			<span aria-hidden="true">{CMS_MESSAGE.SHARED.ARROW_RIGHT}</span>
		</button>
		<Link href={ROUTE.HOME} className={styles.returnLink}>
			{CMS_MESSAGE.LOGIN.BACK_TO_SITE}
		</Link>
	</form>
);
