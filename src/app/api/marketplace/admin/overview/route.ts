import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminOverview,
	adminRoute,
	type TAdminRequest,
} from "@/lib/marketplace/admin";

export const dynamic = "force-dynamic";

export const GET = (request: Request): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.OVERVIEW,
		request,
		async (admin: TAdminRequest): Promise<Response> =>
			adminJson(admin, { overview: await adminOverview(admin.db, admin.now) }),
	);
