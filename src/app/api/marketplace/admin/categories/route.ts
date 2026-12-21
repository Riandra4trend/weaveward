import {
	categoryInputSchema,
	createCategory,
	listCategoriesWithCounts,
	PRODUCT_STATUSES,
} from "@/lib/marketplace";
import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminRoute,
	readAdminInput,
	type TAdminRequest,
} from "@/lib/marketplace/admin";
import { HTTP_STATUS } from "@/shared/http";

export const dynamic = "force-dynamic";

export const GET = (request: Request): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.CATEGORIES,
		request,
		async (admin: TAdminRequest): Promise<Response> =>
			adminJson(admin, {
				categories: await listCategoriesWithCounts(admin.db, PRODUCT_STATUSES),
			}),
	);

export const POST = (request: Request): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.CATEGORIES,
		request,
		async (admin: TAdminRequest): Promise<Response> => {
			const input = await readAdminInput(admin, categoryInputSchema);
			return adminJson(
				admin,
				{ category: await createCategory(admin.db, input, admin.now) },
				HTTP_STATUS.CREATED,
			);
		},
	);
