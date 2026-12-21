import Link from "next/link";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { ACCOUNT_TONE, type TAccountTone } from "../../_constants/account-dom";
import sharedStyles from "../../account.module.css";
import styles from "../auth.module.css";

export type TAuthDoneProps = {
	title: string;
	body: string;
	linkLabel: string;
	href: string;
	tone?: TAccountTone;
};

export const AuthDone: FC<TAuthDoneProps> = (props): ReactElement => (
	<div
		className={styles.done}
		data-tone={props.tone ?? ACCOUNT_TONE.POSITIVE}
		role="status"
	>
		<span className={styles.doneMark} aria-hidden="true" />
		<h1 className={styles.title}>{props.title}</h1>
		<p className={styles.description}>{props.body}</p>
		<Link href={props.href} className={sharedStyles.primaryButton}>
			{props.linkLabel}
			<span aria-hidden="true">{MARKETPLACE_MESSAGE.ACCOUNT.ARROW}</span>
		</Link>
	</div>
);
