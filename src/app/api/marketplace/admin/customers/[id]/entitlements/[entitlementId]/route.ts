import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminRoute,
	changeCustomerEntitlement,
	entitlementActionSchema,
	readAdminInput,
	type TAdminRequest,
} from "@/lib/marketplace/admin";

type TEntitlementSegment = {
	params: Promise<{ id: string; entitlementId: string }>;
};

export const dynamic = "force-dynamic";

export const POST = (
	request: Request,
	segment: TEntitlementSegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.CUSTOMER_ENTITLEMENT,
		request,
		async (admin: TAdminRequest): Promise<Response> => {
			const input = await readAdminInput(admin, entitlementActionSchema);
			const params = await segment.params;
			return adminJson(admin, {
				entitlement: await changeCustomerEntitlement(
					admin.db,
					params.id,
					params.entitlementId,
					input,
					admin.now,
				),
			});
		},
	);
