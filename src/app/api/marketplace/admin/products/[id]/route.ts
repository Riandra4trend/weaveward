import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminProductInputSchema,
	adminRoute,
	getAdminProduct,
	readAdminInput,
	saveAdminProduct,
	type TAdminRequest,
} from "@/lib/marketplace/admin";

type TProductSegment = {
	params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export const GET = (
	request: Request,
	segment: TProductSegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.PRODUCT,
		request,
		async (admin: TAdminRequest): Promise<Response> =>
			adminJson(admin, {
				product: await getAdminProduct(admin.db, (await segment.params).id),
			}),
	);

export const PUT = (
	request: Request,
	segment: TProductSegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.PRODUCT,
		request,
		async (admin: TAdminRequest): Promise<Response> => {
			const input = await readAdminInput(admin, adminProductInputSchema);
			const id = (await segment.params).id;
			return adminJson(admin, {
				product: await saveAdminProduct(admin.db, id, input, admin.now),
			});
		},
	);
