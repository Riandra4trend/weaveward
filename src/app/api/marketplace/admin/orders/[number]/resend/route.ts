import { retryDelivery } from "@/lib/marketplace/fulfilment";
import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminRoute,
	readAdminInput,
	requireOrderDelivery,
	resendInputSchema,
	type TAdminRequest,
} from "@/lib/marketplace/admin";

type TResendSegment = {
	params: Promise<{ number: string }>;
};

export const dynamic = "force-dynamic";

export const POST = (
	request: Request,
	segment: TResendSegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.ORDER_RESEND,
		request,
		async (admin: TAdminRequest): Promise<Response> => {
			const input = await readAdminInput(admin, resendInputSchema);
			const delivery = await requireOrderDelivery(
				admin.db,
				(await segment.params).number,
				input.deliveryId,
			);
			return adminJson(admin, {
				delivery: await retryDelivery(admin.db, delivery.id, admin.now),
			});
		},
	);
