import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminRoute,
	changeCustomerStatus,
	customerStatusInputSchema,
	getAdminCustomer,
	readAdminInput,
	type TAdminRequest,
} from "@/lib/marketplace/admin";

type TCustomerSegment = {
	params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export const GET = (
	request: Request,
	segment: TCustomerSegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.CUSTOMER,
		request,
		async (admin: TAdminRequest): Promise<Response> =>
			adminJson(admin, {
				customer: await getAdminCustomer(
					admin.db,
					(await segment.params).id,
					admin.now,
				),
			}),
	);

export const PUT = (
	request: Request,
	segment: TCustomerSegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.CUSTOMER,
		request,
		async (admin: TAdminRequest): Promise<Response> => {
			const input = await readAdminInput(admin, customerStatusInputSchema);
			return adminJson(admin, {
				customer: await changeCustomerStatus(
					admin.db,
					(await segment.params).id,
					input.status,
					admin.now,
				),
			});
		},
	);
