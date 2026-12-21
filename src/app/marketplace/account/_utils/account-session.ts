import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { getCurrentCustomer } from "@/lib/marketplace/auth/current-customer";
import type { TMarketplaceSessionWithCustomer } from "@/lib/marketplace/schema/account";
import { marketplaceLoginPath } from "@/shared/marketplace-account-routes";
import {
	marketplaceAccountPath,
	type TMarketplaceAccountSection,
} from "@/shared/marketplace-routes";

export const currentAccountSession = cache(
	async (): Promise<TMarketplaceSessionWithCustomer | null> => {
		await connection();
		return getCurrentCustomer();
	},
);

export const requireAccountSession = async (
	section: TMarketplaceAccountSection,
): Promise<TMarketplaceSessionWithCustomer> => {
	const session = await currentAccountSession();
	if (!session) {
		redirect(marketplaceLoginPath(marketplaceAccountPath(section)));
	}
	return session;
};
