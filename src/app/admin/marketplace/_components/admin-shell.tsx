import Link from "next/link";
import type { FC, ReactElement, ReactNode } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { ADMIN_NAV_VARIANT } from "../_constants/navigation";
import styles from "../marketplace-admin.module.css";
import { AdminNavLinks } from "./admin-nav-links";

type TAdminShellProps = {
	children: ReactNode;
};

const SHELL = MARKETPLACE_MESSAGE.ADMIN;
const CONTENT_ID = "marketplace-admin-content";
const NEW_TAB = "_blank";
const EXTERNAL_REL = "noopener noreferrer";

export const AdminShell: FC<TAdminShellProps> = (props): ReactElement => (
	<div className={styles.shell}>
		<a className={styles.skipLink} href={`#${CONTENT_ID}`}>
			{SHELL.SKIP_TO_CONTENT}
		</a>
		<aside className={styles.side}>
			<Link className={styles.brand} href={ROUTE.ADMIN_MARKETPLACE}>
				<span aria-hidden="true">{SHELL.BRAND_MARK}</span>
				<b>{SHELL.BRAND_NAME}</b>
			</Link>
			<p className={styles.sideLabel}>{SHELL.SIDE_LABEL}</p>
			<nav aria-label={SHELL.NAV_LABEL}>
				<AdminNavLinks variant={ADMIN_NAV_VARIANT.SIDE} />
			</nav>
			<div className={styles.sideFooter}>
				<Link className={styles.sideLink} href={ROUTE.ADMIN}>
					<span aria-hidden="true">{SHELL.ICON_ARTICLES}</span>
					<span className={styles.sideText}>{SHELL.NAV_ARTICLES}</span>
				</Link>
				<Link
					className={styles.sideLink}
					href={ROUTE.MARKETPLACE}
					target={NEW_TAB}
					rel={EXTERNAL_REL}
				>
					<span aria-hidden="true">{SHELL.ICON_STOREFRONT}</span>
					<span className={styles.sideText}>{SHELL.NAV_STOREFRONT}</span>
				</Link>
			</div>
		</aside>
		<div className={styles.main}>
			<header className={styles.topBar}>
				<span>
					{SHELL.BREADCRUMB}
					<strong>{SHELL.PAGE_TITLE}</strong>
				</span>
				<Link href={ROUTE.ADMIN}>{SHELL.NAV_ARTICLES}</Link>
			</header>
			<nav className={styles.tabs} aria-label={SHELL.NAV_LABEL}>
				<AdminNavLinks variant={ADMIN_NAV_VARIANT.TABS} />
			</nav>
			<main id={CONTENT_ID} className={styles.content} tabIndex={-1}>
				{props.children}
			</main>
		</div>
	</div>
);
