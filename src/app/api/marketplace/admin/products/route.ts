import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminProductInputSchema,
	adminRoute,
	listAdminProducts,
	readAdminInput,
	saveAdminProduct,
	searchParamsOf,
	type TAdminRequest,
} from "@/lib/marketplace/admin";
import { HTTP_STATUS } from "@/shared/http";

export const dynamic = "force-dynamic";

export const GET = (request: Request): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.PRODUCTS,
		request,
		async (admin: TAdminRequest): Promise<Response> =>
			adminJson(admin, {
				products: await listAdminProducts(admin.db, searchParamsOf(request)),
			}),
	);

export const POST = (request: Request): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.PRODUCTS,
		request,
		async (admin: TAdminRequest): Promise<Response> => {
			const input = await readAdminInput(admin, adminProductInputSchema);
			const detail = await saveAdminProduct(admin.db, null, input, admin.now);
			return adminJson(admin, { product: detail }, HTTP_STATUS.CREATED);
		},
	);
