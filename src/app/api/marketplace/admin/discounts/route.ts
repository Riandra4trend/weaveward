import { createDiscount, listDiscounts } from "@/lib/marketplace";
import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminDiscountInputSchema,
	adminJson,
	adminRoute,
	readAdminInput,
	type TAdminRequest,
} from "@/lib/marketplace/admin";
import { HTTP_STATUS } from "@/shared/http";

export const dynamic = "force-dynamic";

export const GET = (request: Request): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.DISCOUNTS,
		request,
		async (admin: TAdminRequest): Promise<Response> =>
			adminJson(admin, { discounts: await listDiscounts(admin.db) }),
	);

export const POST = (request: Request): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.DISCOUNTS,
		request,
		async (admin: TAdminRequest): Promise<Response> => {
			const input = await readAdminInput(admin, adminDiscountInputSchema);
			return adminJson(
				admin,
				{ discount: await createDiscount(admin.db, input, admin.now) },
				HTTP_STATUS.CREATED,
			);
		},
	);
