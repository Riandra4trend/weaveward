import { retryDelivery } from "@/lib/marketplace/fulfilment";
import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminRoute,
	type TAdminRequest,
} from "@/lib/marketplace/admin";

type TRetrySegment = {
	params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export const POST = (
	request: Request,
	segment: TRetrySegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.DELIVERY_RETRY,
		request,
		async (admin: TAdminRequest): Promise<Response> =>
			adminJson(admin, {
				delivery: await retryDelivery(
					admin.db,
					(await segment.params).id,
					admin.now,
				),
			}),
	);
