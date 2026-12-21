import Link from "next/link";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import styles from "../order.module.css";

type TOrderLockedProps = {
	signedIn: boolean;
};

const RECEIPT = MARKETPLACE_MESSAGE.RECEIPT;

export const OrderLocked: FC<TOrderLockedProps> = (props): ReactElement => (
	<div className={styles.locked}>
		<h1 className={styles.lockedTitle}>{RECEIPT.LOCKED_TITLE}</h1>
		<p className={styles.statusBody}>{RECEIPT.LOCKED_BODY}</p>
		{props.signedIn ? null : (
			<Link
				href={MARKETPLACE_PATH.ACCOUNT_LOGIN}
				className="button button-primary"
			>
				{RECEIPT.LOCKED_SIGN_IN}
			</Link>
		)}
	</div>
);
