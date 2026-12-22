"use client";

import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { ARIA_CURRENT } from "@/components/site-header/nav-links";
import { cn } from "@/lib/utils";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import styles from "./marketplace-nav.module.css";
import {
	type TMarketplaceNavLink,
	useMarketplaceNav,
} from "./use-marketplace-nav";

const ariaCurrent = (current: boolean): typeof ARIA_CURRENT.PAGE | undefined =>
	current ? ARIA_CURRENT.PAGE : undefined;

export const MarketplaceNav: FC = (): ReactElement => {
	const nav = useMarketplaceNav();
	return (
		<nav
			className={styles.bar}
			aria-label={MARKETPLACE_MESSAGE.STOREFRONT.NAV_LABEL}
		>
			<div className={cn("container", styles.inner)}>
				<Link
					href={MARKETPLACE_PATH.ROOT}
					className={styles.home}
					aria-current={ariaCurrent(nav.homeCurrent)}
				>
					<span className={styles.homeMark} aria-hidden="true" />
					<span className={styles.compactHidden}>
						{MARKETPLACE_MESSAGE.STOREFRONT.NAV_HOME}
					</span>
				</Link>
				<ul className={styles.links}>
					{A.map(
						nav.links,
						(link: TMarketplaceNavLink): ReactElement => (
							<li key={link.href}>
								<Link
									href={link.href}
									className={styles.link}
									aria-current={ariaCurrent(link.current)}
								>
									{link.label}
								</Link>
							</li>
						),
					)}
				</ul>
				<ul className={styles.actions}>
					<li>
						<Link
							href={nav.account.href}
							className={styles.link}
							aria-current={ariaCurrent(nav.account.current)}
						>
							{nav.account.label}
						</Link>
					</li>
					<li>
						<Link
							href={nav.cart.href}
							className={cn(styles.link, styles.cart)}
							aria-current={ariaCurrent(nav.cart.current)}
							aria-label={nav.cartLabel}
						>
							<span className={styles.cartIcon} aria-hidden="true" />
							<span className={styles.compactHidden}>{nav.cart.label}</span>
							{nav.cartCount > 0 && (
								<span className={styles.count} aria-hidden="true">
									{nav.cartCount}
								</span>
							)}
						</Link>
					</li>
				</ul>
			</div>
		</nav>
	);
};
