import { updateDiscount } from "@/lib/marketplace";
import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminDiscountInputSchema,
	adminJson,
	adminRoute,
	readAdminInput,
	type TAdminRequest,
} from "@/lib/marketplace/admin";

type TDiscountSegment = {
	params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export const PUT = (
	request: Request,
	segment: TDiscountSegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.DISCOUNT,
		request,
		async (admin: TAdminRequest): Promise<Response> => {
			const input = await readAdminInput(admin, adminDiscountInputSchema);
			return adminJson(admin, {
				discount: await updateDiscount(
					admin.db,
					(await segment.params).id,
					input,
					admin.now,
				),
			});
		},
	);
