"use client";

import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { adminMarketplacePath } from "@/shared/marketplace-routes";
import {
	ADMIN_NAV_ITEMS,
	ADMIN_NAV_VARIANT,
	type TAdminNavItem,
	type TAdminNavVariant,
} from "../_constants/navigation";
import { useActiveSection } from "../_hooks/use-active-section";
import styles from "../marketplace-admin.module.css";

type TAdminNavLinksProps = {
	variant: TAdminNavVariant;
};

const CURRENT_PAGE = "page";

export const AdminNavLinks: FC<TAdminNavLinksProps> = (props): ReactElement => {
	const isActive = useActiveSection();
	const side = props.variant === ADMIN_NAV_VARIANT.SIDE;
	const links = A.map(
		ADMIN_NAV_ITEMS,
		(item: TAdminNavItem): ReactElement => (
			<Link
				key={item.section}
				href={adminMarketplacePath(item.section)}
				className={side ? styles.sideLink : undefined}
				aria-current={isActive(item.section) ? CURRENT_PAGE : undefined}
			>
				{side ? <span aria-hidden="true">{item.icon}</span> : null}
				<span className={side ? styles.sideText : undefined}>{item.label}</span>
			</Link>
		),
	);
	return side ? (
		<ul className={styles.sideList}>
			{A.mapWithIndex(
				links,
				(index: number, link: ReactElement): ReactElement => (
					<li key={ADMIN_NAV_ITEMS[index]?.section}>{link}</li>
				),
			)}
		</ul>
	) : (
		<>{links}</>
	);
};
