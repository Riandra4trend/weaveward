import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminRoute,
	listAdminEmails,
	searchParamsOf,
	type TAdminRequest,
} from "@/lib/marketplace/admin";

export const dynamic = "force-dynamic";

export const GET = (request: Request): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.EMAILS,
		request,
		async (admin: TAdminRequest): Promise<Response> =>
			adminJson(admin, {
				emails: await listAdminEmails(admin.db, searchParamsOf(request)),
			}),
	);
