import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminRoute,
	signOutEverywhere,
	type TAdminRequest,
} from "@/lib/marketplace/admin";

type TSessionsSegment = {
	params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export const DELETE = (
	request: Request,
	segment: TSessionsSegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.CUSTOMER_SESSIONS,
		request,
		async (admin: TAdminRequest): Promise<Response> =>
			adminJson(admin, {
				signedOut: await signOutEverywhere(admin.db, (await segment.params).id),
			}),
	);
