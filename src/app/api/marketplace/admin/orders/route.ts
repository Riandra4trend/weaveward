import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminRoute,
	listAdminOrders,
	searchParamsOf,
	type TAdminRequest,
} from "@/lib/marketplace/admin";

export const dynamic = "force-dynamic";

export const GET = (request: Request): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.ORDERS,
		request,
		async (admin: TAdminRequest): Promise<Response> =>
			adminJson(admin, {
				orders: await listAdminOrders(admin.db, searchParamsOf(request)),
			}),
	);
