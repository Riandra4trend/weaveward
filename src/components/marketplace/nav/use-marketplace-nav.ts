"use client";

import { A, S } from "@mobily/ts-belt";
import { usePathname } from "next/navigation";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_PATH,
	MARKETPLACE_PRODUCTS_SEGMENT,
} from "@/shared/marketplace-routes";
import { useMarketplaceCart } from "../cart/use-marketplace-cart";

export type TMarketplaceNavLink = {
	href: string;
	label: string;
	current: boolean;
};

export type TMarketplaceNav = {
	homeCurrent: boolean;
	links: readonly TMarketplaceNavLink[];
	cart: TMarketplaceNavLink;
	cartCount: number;
	cartLabel: string;
	account: TMarketplaceNavLink;
};

const STOREFRONT = MARKETPLACE_MESSAGE.STOREFRONT;
const SEPARATOR = "/";
const PRODUCTS_PREFIX = `${MARKETPLACE_PATH.ROOT}${SEPARATOR}${MARKETPLACE_PRODUCTS_SEGMENT}`;

const within = (pathname: string, base: string): boolean =>
	pathname === base || S.startsWith(pathname, `${base}${SEPARATOR}`);

export const useMarketplaceNav = (): TMarketplaceNav => {
	const pathname = usePathname() ?? "";
	const cart = useMarketplaceCart();
	const browseCurrent =
		within(pathname, MARKETPLACE_PATH.CATALOG) ||
		within(pathname, PRODUCTS_PREFIX);
	return {
		homeCurrent: pathname === MARKETPLACE_PATH.ROOT,
		links: [
			{
				href: MARKETPLACE_PATH.CATALOG,
				label: STOREFRONT.NAV_BROWSE,
				current: browseCurrent,
			},
			{
				href: MARKETPLACE_PATH.LICENSES,
				label: STOREFRONT.NAV_LICENSES,
				current: within(pathname, MARKETPLACE_PATH.LICENSES),
			},
		],
		cart: {
			href: MARKETPLACE_PATH.CART,
			label: STOREFRONT.NAV_CART,
			current: A.some(
				[MARKETPLACE_PATH.CART, MARKETPLACE_PATH.CHECKOUT],
				(base: string): boolean => within(pathname, base),
			),
		},
		cartCount: cart.count,
		cartLabel: STOREFRONT.NAV_CART_LABEL(cart.count),
		account: {
			href: MARKETPLACE_PATH.ACCOUNT,
			label: STOREFRONT.NAV_ACCOUNT,
			current: within(pathname, MARKETPLACE_PATH.ACCOUNT),
		},
	};
};
