"use client";

import { Arrow } from "@/components/arrow";
import { Brand } from "@/components/brand";
import { cn } from "@/lib/utils";
import { APP_MESSAGE, NAV_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { NAV_CTA, SITE_NAVIGATION_ID, type TNavItem } from "./nav-links";
import { useSiteHeader } from "./use-site-header";

export const SiteHeader: FC = (): ReactElement => {
	const header = useSiteHeader();
	return (
		<header className="site-header">
			<div className="container header-inner">
				<Link
					href={ROUTE.HOME}
					className="brand-link"
					aria-label={APP_MESSAGE.HOME_LABEL}
					onClick={header.close}
				>
					<Brand />
				</Link>
				<button
					ref={header.toggleRef}
					type="button"
					className="menu-toggle"
					aria-expanded={header.isOpen}
					aria-controls={SITE_NAVIGATION_ID}
					aria-label={header.toggleLabel}
					onClick={header.toggle}
				>
					<span aria-hidden="true" />
					<span aria-hidden="true" />
				</button>
				<nav
					ref={header.navRef}
					id={SITE_NAVIGATION_ID}
					className={cn("site-nav", header.isOpen && "is-open")}
					aria-label={NAV_MESSAGE.MAIN_NAVIGATION}
				>
					{A.map(
						header.items,
						(item: TNavItem): ReactElement => (
							<Link
								key={item.href}
								href={item.href}
								aria-current={item.current}
								onClick={header.close}
							>
								{item.label}
							</Link>
						),
					)}
					<Link
						href={NAV_CTA.href}
						className="button button-primary nav-cta"
						onClick={header.close}
					>
						{NAV_CTA.label} <Arrow />
					</Link>
				</nav>
			</div>
		</header>
	);
};
