import {
	DELIVERY_STATUS,
	type TOrderStatus,
} from "@/lib/marketplace/constants";
import {
	ADMIN_MARKETPLACE_SECTION,
	adminMarketplacePath,
} from "@/shared/marketplace-routes";
import { hrefWith } from "../_utils/search-params";

export const OVERVIEW_LINK_PARAM = {
	STATUS: "status",
} as const;

export const ordersByStatusPath = (status: TOrderStatus): string =>
	hrefWith(
		adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.ORDERS),
		{},
		{ [OVERVIEW_LINK_PARAM.STATUS]: status },
	);

export const failedDeliveriesPath = (): string =>
	hrefWith(
		adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.DELIVERIES),
		{},
		{ [OVERVIEW_LINK_PARAM.STATUS]: DELIVERY_STATUS.FAILED },
	);
