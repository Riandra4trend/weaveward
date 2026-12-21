import { A, S } from "@mobily/ts-belt";
import { usePathname } from "next/navigation";
import {
	MARKETPLACE_ACCOUNT_SECTION,
	marketplaceAccountPath,
} from "@/shared/marketplace-routes";
import {
	ACCOUNT_NAV_ITEMS,
	type TAccountNavItem,
} from "../_constants/account-nav";

export type TAccountNavLink = TAccountNavItem & {
	href: string;
	current: boolean;
};

export type TAccountNav = {
	links: readonly TAccountNavLink[];
	primary: readonly TAccountNavLink[];
	secondary: readonly TAccountNavLink[];
	moreCurrent: boolean;
};

const PATH_SEPARATOR = "/";

const isCurrent = (
	pathname: string,
	item: TAccountNavItem,
	href: string,
): boolean =>
	item.section === MARKETPLACE_ACCOUNT_SECTION.OVERVIEW
		? pathname === href
		: pathname === href || S.startsWith(pathname, `${href}${PATH_SEPARATOR}`);

export const useAccountNav = (): TAccountNav => {
	const pathname = usePathname();
	const links = A.map(
		ACCOUNT_NAV_ITEMS,
		(item: TAccountNavItem): TAccountNavLink => {
			const href = marketplaceAccountPath(item.section);
			return { ...item, href, current: isCurrent(pathname, item, href) };
		},
	);
	const secondary = A.filter(
		links,
		(link: TAccountNavLink): boolean => !link.primary,
	);
	return {
		links,
		primary: A.filter(links, (link: TAccountNavLink): boolean => link.primary),
		secondary,
		moreCurrent: A.some(
			secondary,
			(link: TAccountNavLink): boolean => link.current,
		),
	};
};
