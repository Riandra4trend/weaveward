import type { TAccountOverview } from "@/lib/marketplace/account/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_ACCOUNT_SECTION,
	marketplaceAccountPath,
} from "@/shared/marketplace-routes";
import { ACCOUNT_ICON, type TAccountIcon } from "../../_constants/account-nav";

const ACCOUNT = MARKETPLACE_MESSAGE.ACCOUNT;

export type TOverviewStat = {
	label: string;
	value: number;
	href: string;
	icon: TAccountIcon;
	highlight: boolean;
};

export const overviewStats = (
	overview: TAccountOverview,
): readonly TOverviewStat[] => [
	{
		label: ACCOUNT.STAT_PURCHASES,
		value: overview.purchaseCount,
		href: marketplaceAccountPath(MARKETPLACE_ACCOUNT_SECTION.PURCHASES),
		icon: ACCOUNT_ICON.LICENSES,
		highlight: false,
	},
	{
		label: ACCOUNT.STAT_READY,
		value: overview.readyDownloadCount,
		href: marketplaceAccountPath(MARKETPLACE_ACCOUNT_SECTION.PURCHASES),
		icon: ACCOUNT_ICON.PURCHASES,
		highlight: overview.readyDownloadCount > 0,
	},
	{
		label: ACCOUNT.STAT_ORDERS,
		value: overview.orderCount,
		href: marketplaceAccountPath(MARKETPLACE_ACCOUNT_SECTION.ORDERS),
		icon: ACCOUNT_ICON.ORDERS,
		highlight: false,
	},
	{
		label: ACCOUNT.STAT_PENDING,
		value: overview.pendingOrderCount,
		href: marketplaceAccountPath(MARKETPLACE_ACCOUNT_SECTION.ORDERS),
		icon: ACCOUNT_ICON.PAYMENTS,
		highlight: overview.pendingOrderCount > 0,
	},
	{
		label: ACCOUNT.STAT_UPDATES,
		value: overview.releaseCount,
		href: marketplaceAccountPath(MARKETPLACE_ACCOUNT_SECTION.UPDATES),
		icon: ACCOUNT_ICON.UPDATES,
		highlight: false,
	},
];
