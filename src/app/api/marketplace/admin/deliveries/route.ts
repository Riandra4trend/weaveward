import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminRoute,
	listAdminDeliveries,
	searchParamsOf,
	type TAdminRequest,
} from "@/lib/marketplace/admin";

export const dynamic = "force-dynamic";

export const GET = (request: Request): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.DELIVERIES,
		request,
		async (admin: TAdminRequest): Promise<Response> =>
			adminJson(admin, {
				deliveries: await listAdminDeliveries(
					admin.db,
					searchParamsOf(request),
				),
			}),
	);
