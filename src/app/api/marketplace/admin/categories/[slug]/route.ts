import {
	categoryUpdateSchema,
	deleteCategory,
	updateCategory,
} from "@/lib/marketplace";
import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminRoute,
	readAdminInput,
	type TAdminRequest,
} from "@/lib/marketplace/admin";

type TCategorySegment = {
	params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export const PUT = (
	request: Request,
	segment: TCategorySegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.CATEGORY,
		request,
		async (admin: TAdminRequest): Promise<Response> => {
			const input = await readAdminInput(admin, categoryUpdateSchema);
			const slug = (await segment.params).slug;
			return adminJson(admin, {
				category: await updateCategory(admin.db, slug, input, admin.now),
			});
		},
	);

export const DELETE = (
	request: Request,
	segment: TCategorySegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.CATEGORY,
		request,
		async (admin: TAdminRequest): Promise<Response> => {
			await deleteCategory(admin.db, (await segment.params).slug);
			return adminJson(admin, { deleted: true });
		},
	);
