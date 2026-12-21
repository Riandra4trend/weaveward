"use client";

import { S } from "@mobily/ts-belt";
import { usePathname } from "next/navigation";
import {
	ADMIN_MARKETPLACE_SECTION,
	adminMarketplacePath,
	type TAdminMarketplaceSection,
} from "@/shared/marketplace-routes";

export const useActiveSection = (): ((
	section: TAdminMarketplaceSection,
) => boolean) => {
	const pathname = usePathname();
	return (section: TAdminMarketplaceSection): boolean => {
		const path = adminMarketplacePath(section);
		return section === ADMIN_MARKETPLACE_SECTION.OVERVIEW
			? pathname === path
			: pathname === path || S.startsWith(pathname, `${path}/`);
	};
};
