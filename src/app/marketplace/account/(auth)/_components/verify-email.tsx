"use client";

import type { FC, ReactElement } from "react";
import { match } from "ts-pattern";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import { ACCOUNT_TONE } from "../../_constants/account-dom";
import { useVerifyEmail, VERIFY_STATE } from "../../_hooks/use-verify-email";
import styles from "../auth.module.css";
import { AuthDone } from "./auth-done";
import { AuthHeading } from "./auth-heading";

export type TVerifyEmailProps = {
	token: string;
};

const AUTH = MARKETPLACE_MESSAGE.AUTH;

export const VerifyEmail: FC<TVerifyEmailProps> = (props): ReactElement => {
	const verify = useVerifyEmail(props.token);
	return match(verify.state)
		.with(
			VERIFY_STATE.PENDING,
			(): ReactElement => (
				<div className={styles.pending} role="status" aria-live="polite">
					<AuthHeading
						title={AUTH.VERIFY_TITLE}
						description={AUTH.VERIFY_DESCRIPTION}
					/>
					<p className={styles.pendingLine}>
						<span className={styles.spinner} aria-hidden="true" />
						{AUTH.VERIFY_PENDING}
					</p>
				</div>
			),
		)
		.with(
			VERIFY_STATE.SUCCESS,
			(): ReactElement => (
				<AuthDone
					title={AUTH.VERIFY_SUCCESS_TITLE}
					body={AUTH.VERIFIED}
					linkLabel={AUTH.VERIFY_CONTINUE}
					href={MARKETPLACE_PATH.ACCOUNT}
				/>
			),
		)
		.with(
			VERIFY_STATE.ERROR,
			(): ReactElement => (
				<AuthDone
					title={AUTH.VERIFY_FAILED_TITLE}
					body={verify.error ?? AUTH.TOKEN_INVALID}
					linkLabel={AUTH.BACK_TO_LOGIN}
					href={MARKETPLACE_PATH.ACCOUNT_LOGIN}
					tone={ACCOUNT_TONE.NEGATIVE}
				/>
			),
		)
		.exhaustive();
};
