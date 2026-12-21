import { isWithinPath } from "@/components/site-shell/path-match";
import { NAV_MESSAGE } from "@/messages";
import { ROUTE, type TRoute } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";

export const SITE_NAVIGATION_ID = "site-navigation";

export const ARIA_CURRENT = {
	PAGE: "page",
	SECTION: "true",
} as const;

export type TAriaCurrent = (typeof ARIA_CURRENT)[keyof typeof ARIA_CURRENT];

export type TNavLink = {
	href: TRoute;
	label: string;
};

export type TNavItem = TNavLink & {
	current?: TAriaCurrent;
};

export const NAV_LINKS: readonly TNavLink[] = [
	{ href: ROUTE.SERVICES, label: NAV_MESSAGE.SERVICES },
	{ href: ROUTE.WORK, label: NAV_MESSAGE.WORK },
	{ href: ROUTE.INDUSTRIES, label: NAV_MESSAGE.INDUSTRIES },
	{ href: ROUTE.ARTICLES, label: NAV_MESSAGE.ARTICLES },
	{ href: ROUTE.ABOUT, label: NAV_MESSAGE.ABOUT },
	{ href: ROUTE.MARKETPLACE, label: NAV_MESSAGE.MARKETPLACE },
];

export const NAV_CTA: TNavLink = {
	href: ROUTE.CONTACT,
	label: NAV_MESSAGE.CTA,
};

export const navCurrent = (
	pathname: string,
	href: string,
): TAriaCurrent | undefined =>
	match(pathname)
		.with(href, (): TAriaCurrent => ARIA_CURRENT.PAGE)
		.when(
			(path: string): boolean => isWithinPath(path, href),
			(): TAriaCurrent => ARIA_CURRENT.SECTION,
		)
		.otherwise((): undefined => undefined);

export const navItems = (pathname: string): readonly TNavItem[] =>
	A.map(
		NAV_LINKS,
		(link: TNavLink): TNavItem => ({
			...link,
			current: navCurrent(pathname, link.href),
		}),
	);
