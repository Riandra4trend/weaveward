"use client";

import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { NavIcon } from "../../_components/nav-icon";
import { ACCOUNT_ICON } from "../../_constants/account-nav";
import { ACCOUNT_DOM_ID } from "../../_constants/account-dom";
import {
	type TAccountNavLink,
	useAccountNav,
} from "../../_hooks/use-account-nav";
import { useMoreDrawer } from "../../_hooks/use-more-drawer";
import styles from "../shell.module.css";
import { AccountNavLink } from "./account-nav-link";
import { MoreDrawer } from "./more-drawer";

export type TMobileTabBarProps = {
	name: string;
	email: string;
};

const ACCOUNT = MARKETPLACE_MESSAGE.ACCOUNT;
const DRAWER_ID = ACCOUNT_DOM_ID.MORE_DRAWER;
const CURRENT_PAGE = "page";

export const MobileTabBar: FC<TMobileTabBarProps> = (props): ReactElement => {
	const nav = useAccountNav();
	const drawer = useMoreDrawer();
	return (
		<>
			<nav className={styles.tabBar} aria-label={ACCOUNT.NAV_MOBILE_LABEL}>
				<ul className={styles.tabList}>
					{A.map(
						nav.primary,
						(link: TAccountNavLink): ReactElement => (
							<li key={link.href}>
								<AccountNavLink link={link} className={styles.tab} />
							</li>
						),
					)}
					<li>
						<button
							type="button"
							className={styles.tab}
							onClick={drawer.show}
							aria-haspopup="dialog"
							aria-expanded={drawer.open}
							aria-controls={DRAWER_ID}
							aria-label={ACCOUNT.NAV_MORE_LABEL}
							aria-current={nav.moreCurrent ? CURRENT_PAGE : undefined}
						>
							<NavIcon icon={ACCOUNT_ICON.MORE} />
							<span>{ACCOUNT.NAV_MORE}</span>
						</button>
					</li>
				</ul>
			</nav>
			<MoreDrawer
				drawer={drawer}
				links={nav.secondary}
				name={props.name}
				email={props.email}
			/>
		</>
	);
};
