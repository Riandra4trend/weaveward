import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminRoute,
	readAdminInput,
	refundInputSchema,
	refundOrder,
	type TAdminRequest,
} from "@/lib/marketplace/admin";

type TRefundSegment = {
	params: Promise<{ number: string }>;
};

export const dynamic = "force-dynamic";

export const POST = (
	request: Request,
	segment: TRefundSegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.ORDER_REFUND,
		request,
		async (admin: TAdminRequest): Promise<Response> => {
			const input = await readAdminInput(admin, refundInputSchema);
			return adminJson(
				admin,
				await refundOrder(
					admin.db,
					(await segment.params).number,
					input.reason,
					admin.now,
				),
			);
		},
	);
