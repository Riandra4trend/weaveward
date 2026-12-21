"use client";

import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	type TAccountNavLink,
	useAccountNav,
} from "../../_hooks/use-account-nav";
import styles from "../shell.module.css";
import { AccountIdentity } from "./account-identity";
import { AccountNavLink } from "./account-nav-link";
import { SignOutButton } from "./sign-out-button";

export type TAccountSidebarProps = {
	name: string;
	email: string;
};

export const AccountSidebar: FC<TAccountSidebarProps> = (
	props,
): ReactElement => {
	const nav = useAccountNav();
	return (
		<aside className={styles.sidebar}>
			<AccountIdentity name={props.name} email={props.email} />
			<nav aria-label={MARKETPLACE_MESSAGE.ACCOUNT.NAV_LABEL}>
				<ul className={styles.sideList}>
					{A.map(
						nav.links,
						(link: TAccountNavLink): ReactElement => (
							<li key={link.href}>
								<AccountNavLink link={link} className={styles.sideLink} />
							</li>
						),
					)}
				</ul>
			</nav>
			<SignOutButton />
		</aside>
	);
};
