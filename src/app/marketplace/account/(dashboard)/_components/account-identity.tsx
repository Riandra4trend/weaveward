import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { nameInitial } from "../../_utils/account-name";
import styles from "../shell.module.css";

export type TAccountIdentityProps = {
	name: string;
	email: string;
};

export const AccountIdentity: FC<TAccountIdentityProps> = (
	props,
): ReactElement => (
	<div className={styles.identity}>
		<span className={styles.avatar} aria-hidden="true">
			{nameInitial(props.name)}
		</span>
		<div className={styles.identityText}>
			<span className={styles.identityCaption}>
				{MARKETPLACE_MESSAGE.ACCOUNT.SIGNED_IN_AS}
			</span>
			<span className={styles.identityName}>{props.name}</span>
			<span className={styles.identityEmail}>{props.email}</span>
		</div>
	</div>
);
