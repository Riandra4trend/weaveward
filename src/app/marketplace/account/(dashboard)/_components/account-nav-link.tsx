"use client";

import Link from "next/link";
import type { FC, ReactElement } from "react";
import { NavIcon } from "../../_components/nav-icon";
import type { TAccountNavLink } from "../../_hooks/use-account-nav";

export type TAccountNavLinkProps = {
	link: TAccountNavLink;
	className: string;
	onNavigate?: () => void;
};

const CURRENT_PAGE = "page";

export const AccountNavLink: FC<TAccountNavLinkProps> = (
	props,
): ReactElement => (
	<Link
		href={props.link.href}
		className={props.className}
		aria-current={props.link.current ? CURRENT_PAGE : undefined}
		onClick={props.onNavigate}
	>
		<NavIcon icon={props.link.icon} />
		<span>{props.link.label}</span>
	</Link>
);
