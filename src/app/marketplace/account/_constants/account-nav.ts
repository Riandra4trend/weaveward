import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_ACCOUNT_SECTION,
	type TMarketplaceAccountSection,
} from "@/shared/marketplace-routes";

const ACCOUNT = MARKETPLACE_MESSAGE.ACCOUNT;

export const ACCOUNT_ICON = {
	OVERVIEW: "M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z",
	ORDERS: "M6 3h12l1 18H5zM9 7a3 3 0 0 0 6 0",
	PAYMENTS: "M3 6h18v12H3zM3 10h18M7 15h3",
	PURCHASES: "M12 3v12M7 10l5 5 5-5M4 19h16",
	RECEIPTS: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",
	LICENSES: "M14 3a7 7 0 1 1-5 12l-6 6M3 21h4v-4h4v-4",
	UPDATES: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3",
	PROFILE: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
	SETTINGS:
		"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2",
	MORE: "M5 12h.01M12 12h.01M19 12h.01",
	SIGN_OUT: "M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10",
} as const;

export type TAccountIcon = (typeof ACCOUNT_ICON)[keyof typeof ACCOUNT_ICON];

export type TAccountNavItem = {
	section: TMarketplaceAccountSection;
	label: string;
	icon: TAccountIcon;
	primary: boolean;
};

export const ACCOUNT_NAV_ITEMS: readonly TAccountNavItem[] = [
	{
		section: MARKETPLACE_ACCOUNT_SECTION.OVERVIEW,
		label: ACCOUNT.NAV_OVERVIEW,
		icon: ACCOUNT_ICON.OVERVIEW,
		primary: true,
	},
	{
		section: MARKETPLACE_ACCOUNT_SECTION.PURCHASES,
		label: ACCOUNT.NAV_PURCHASES,
		icon: ACCOUNT_ICON.PURCHASES,
		primary: true,
	},
	{
		section: MARKETPLACE_ACCOUNT_SECTION.ORDERS,
		label: ACCOUNT.NAV_ORDERS,
		icon: ACCOUNT_ICON.ORDERS,
		primary: true,
	},
	{
		section: MARKETPLACE_ACCOUNT_SECTION.PAYMENTS,
		label: ACCOUNT.NAV_PAYMENTS,
		icon: ACCOUNT_ICON.PAYMENTS,
		primary: false,
	},
	{
		section: MARKETPLACE_ACCOUNT_SECTION.RECEIPTS,
		label: ACCOUNT.NAV_RECEIPTS,
		icon: ACCOUNT_ICON.RECEIPTS,
		primary: false,
	},
	{
		section: MARKETPLACE_ACCOUNT_SECTION.LICENSES,
		label: ACCOUNT.NAV_LICENSES,
		icon: ACCOUNT_ICON.LICENSES,
		primary: false,
	},
	{
		section: MARKETPLACE_ACCOUNT_SECTION.UPDATES,
		label: ACCOUNT.NAV_UPDATES,
		icon: ACCOUNT_ICON.UPDATES,
		primary: false,
	},
	{
		section: MARKETPLACE_ACCOUNT_SECTION.PROFILE,
		label: ACCOUNT.NAV_PROFILE,
		icon: ACCOUNT_ICON.PROFILE,
		primary: false,
	},
	{
		section: MARKETPLACE_ACCOUNT_SECTION.SETTINGS,
		label: ACCOUNT.NAV_SETTINGS,
		icon: ACCOUNT_ICON.SETTINGS,
		primary: true,
	},
];
