import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminRoute,
	getAdminOrder,
	type TAdminRequest,
} from "@/lib/marketplace/admin";

type TOrderSegment = {
	params: Promise<{ number: string }>;
};

export const dynamic = "force-dynamic";

export const GET = (
	request: Request,
	segment: TOrderSegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.ORDER,
		request,
		async (admin: TAdminRequest): Promise<Response> =>
			adminJson(admin, {
				order: await getAdminOrder(admin.db, (await segment.params).number),
			}),
	);
