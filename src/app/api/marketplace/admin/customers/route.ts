import { listCustomers } from "@/lib/marketplace";
import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminCustomerQuerySchema,
	adminJson,
	adminRoute,
	searchParamsOf,
	type TAdminRequest,
} from "@/lib/marketplace/admin";

export const dynamic = "force-dynamic";

export const GET = (request: Request): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.CUSTOMERS,
		request,
		async (admin: TAdminRequest): Promise<Response> =>
			adminJson(admin, {
				customers: await listCustomers(
					admin.db,
					adminCustomerQuerySchema.parse(searchParamsOf(request)),
				),
			}),
	);
