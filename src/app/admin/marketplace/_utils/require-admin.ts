import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getAdminState } from "@/lib/cms";
import {
	marketplaceDatabase,
	type TMarketplaceDatabase,
} from "@/lib/marketplace";
import { ROUTE } from "@/shared/routes";

export const requireAdminPage = async (): Promise<TMarketplaceDatabase> => {
	await connection();
	const state = await getAdminState();
	if (!state.authenticated) {
		redirect(ROUTE.ADMIN_LOGIN);
	}
	return marketplaceDatabase();
};
