"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import sharedStyles from "../../account.module.css";
import { ACCOUNT_DOM_ID } from "../../_constants/account-dom";
import { FormStatus } from "../../_components/form-status";
import { useResendVerification } from "../../_hooks/use-resend-verification";
import styles from "../shell.module.css";

export type TVerifyBannerProps = {
	email: string;
};

const ACCOUNT = MARKETPLACE_MESSAGE.ACCOUNT;

export const VerifyBanner: FC<TVerifyBannerProps> = (props): ReactElement => {
	const resend = useResendVerification();
	return (
		<section
			className={styles.banner}
			aria-labelledby={ACCOUNT_DOM_ID.VERIFY_TITLE}
		>
			<div className={styles.bannerText}>
				<h2 id={ACCOUNT_DOM_ID.VERIFY_TITLE} className={styles.bannerTitle}>
					{ACCOUNT.UNVERIFIED_TITLE}
				</h2>
				<p>{ACCOUNT.UNVERIFIED_BODY(props.email)}</p>
				<FormStatus
					error={resend.error}
					success={resend.sent ? MARKETPLACE_MESSAGE.AUTH.VERIFY_SENT : null}
				/>
			</div>
			<button
				type="button"
				className={sharedStyles.secondaryButton}
				onClick={resend.resend}
				disabled={resend.pending}
				aria-busy={resend.pending}
			>
				{resend.pending
					? ACCOUNT.UNVERIFIED_SENDING
					: ACCOUNT.UNVERIFIED_RESEND}
			</button>
		</section>
	);
};
