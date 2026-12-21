"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { NavIcon } from "../../_components/nav-icon";
import { ACCOUNT_ICON } from "../../_constants/account-nav";
import { useSignOut } from "../../_hooks/use-sign-out";
import styles from "../shell.module.css";

const AUTH = MARKETPLACE_MESSAGE.AUTH;

export const SignOutButton: FC = (): ReactElement => {
	const session = useSignOut();
	return (
		<div className={styles.signOut}>
			<button
				type="button"
				className={styles.signOutButton}
				onClick={session.signOut}
				disabled={session.pending}
				aria-busy={session.pending}
			>
				<NavIcon icon={ACCOUNT_ICON.SIGN_OUT} />
				<span>{session.pending ? AUTH.SIGNING_OUT : AUTH.SIGN_OUT}</span>
			</button>
			<div aria-live="polite">
				{session.error !== null ? (
					<p role="alert" className={styles.signOutError}>
						{session.error}
					</p>
				) : null}
			</div>
		</div>
	);
};
