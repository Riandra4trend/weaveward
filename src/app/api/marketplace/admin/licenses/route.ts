import { listLicenses } from "@/lib/marketplace";
import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminRoute,
	type TAdminRequest,
} from "@/lib/marketplace/admin";

export const dynamic = "force-dynamic";

export const GET = (request: Request): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.LICENSES,
		request,
		async (admin: TAdminRequest): Promise<Response> =>
			adminJson(admin, { licenses: await listLicenses(admin.db) }),
	);
