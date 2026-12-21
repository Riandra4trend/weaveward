"use client";

import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import type { TAccountNavLink } from "../../_hooks/use-account-nav";
import { ACCOUNT_DOM_ID } from "../../_constants/account-dom";
import type { TMoreDrawer } from "../../_hooks/use-more-drawer";
import styles from "../shell.module.css";
import { AccountIdentity } from "./account-identity";
import { AccountNavLink } from "./account-nav-link";
import { SignOutButton } from "./sign-out-button";

export type TMoreDrawerProps = {
	drawer: TMoreDrawer;
	links: readonly TAccountNavLink[];
	name: string;
	email: string;
};

const ACCOUNT = MARKETPLACE_MESSAGE.ACCOUNT;
const DRAWER_ID = ACCOUNT_DOM_ID.MORE_DRAWER;
const TITLE_ID = ACCOUNT_DOM_ID.MORE_DRAWER_TITLE;

export const MoreDrawer: FC<TMoreDrawerProps> = (props): ReactElement => (
	<dialog
		id={DRAWER_ID}
		ref={props.drawer.dialogRef}
		className={styles.drawer}
		aria-labelledby={TITLE_ID}
		onClose={props.drawer.handleClose}
	>
		<div className={styles.drawerPanel}>
			<div className={styles.drawerHeader}>
				<h2 id={TITLE_ID} className={styles.drawerTitle}>
					{ACCOUNT.DRAWER_TITLE}
				</h2>
				<button
					type="button"
					className={styles.drawerClose}
					onClick={props.drawer.close}
					aria-label={ACCOUNT.DRAWER_CLOSE_LABEL}
				>
					{ACCOUNT.DRAWER_CLOSE}
				</button>
			</div>
			<AccountIdentity name={props.name} email={props.email} />
			<nav aria-label={ACCOUNT.NAV_MORE_LABEL}>
				<ul className={styles.drawerList}>
					{A.map(
						props.links,
						(link: TAccountNavLink): ReactElement => (
							<li key={link.href}>
								<AccountNavLink
									link={link}
									className={styles.drawerLink}
									onNavigate={props.drawer.close}
								/>
							</li>
						),
					)}
				</ul>
			</nav>
			<SignOutButton />
		</div>
	</dialog>
);
