import type { Metadata } from "next";
import { connection } from "next/server";
import type { FC, ReactElement, ReactNode } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { accountMetadata } from "../_utils/account-metadata";
import { AuthValuePanel } from "./_components/auth-value-panel";
import styles from "./auth.module.css";

type TAuthLayoutProps = {
	children: ReactNode;
};

export const metadata: Metadata = accountMetadata(
	MARKETPLACE_MESSAGE.ACCOUNT.META_LOGIN,
);

const AuthLayout: FC<TAuthLayoutProps> = async (
	props,
): Promise<ReactElement> => {
	await connection();
	return (
		<section className={styles.page}>
			<div className={`container ${styles.card}`}>
				<div className={styles.formSide}>{props.children}</div>
				<AuthValuePanel />
			</div>
		</section>
	);
};

export default AuthLayout;
