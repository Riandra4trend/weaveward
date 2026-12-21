import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ADMIN_MARKETPLACE_SECTION,
	type TAdminMarketplaceSection,
} from "@/shared/marketplace-routes";

export type TAdminNavItem = {
	section: TAdminMarketplaceSection;
	label: string;
	icon: string;
};

const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const ADMIN_NAV_ITEMS: readonly TAdminNavItem[] = [
	{
		section: ADMIN_MARKETPLACE_SECTION.OVERVIEW,
		label: SHELL.NAV_OVERVIEW,
		icon: SHELL.ICON_OVERVIEW,
	},
	{
		section: ADMIN_MARKETPLACE_SECTION.PRODUCTS,
		label: SHELL.NAV_PRODUCTS,
		icon: SHELL.ICON_PRODUCTS,
	},
	{
		section: ADMIN_MARKETPLACE_SECTION.ORDERS,
		label: SHELL.NAV_ORDERS,
		icon: SHELL.ICON_ORDERS,
	},
	{
		section: ADMIN_MARKETPLACE_SECTION.CUSTOMERS,
		label: SHELL.NAV_CUSTOMERS,
		icon: SHELL.ICON_CUSTOMERS,
	},
	{
		section: ADMIN_MARKETPLACE_SECTION.DELIVERIES,
		label: SHELL.NAV_DELIVERIES,
		icon: SHELL.ICON_DELIVERIES,
	},
	{
		section: ADMIN_MARKETPLACE_SECTION.DISCOUNTS,
		label: SHELL.NAV_DISCOUNTS,
		icon: SHELL.ICON_DISCOUNTS,
	},
	{
		section: ADMIN_MARKETPLACE_SECTION.CATEGORIES,
		label: SHELL.NAV_CATEGORIES,
		icon: SHELL.ICON_CATEGORIES,
	},
	{
		section: ADMIN_MARKETPLACE_SECTION.LICENSES,
		label: SHELL.NAV_LICENSES,
		icon: SHELL.ICON_LICENSES,
	},
];

export const ADMIN_NAV_VARIANT = {
	SIDE: "side",
	TABS: "tabs",
} as const;

export type TAdminNavVariant =
	(typeof ADMIN_NAV_VARIANT)[keyof typeof ADMIN_NAV_VARIANT];
