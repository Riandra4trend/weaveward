import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminReleaseInputSchema,
	adminRoute,
	publishProductRelease,
	readAdminInput,
	type TAdminRequest,
} from "@/lib/marketplace/admin";
import { listReleases, requireProduct } from "@/lib/marketplace";
import { HTTP_STATUS } from "@/shared/http";

type TReleasesSegment = {
	params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export const GET = (
	request: Request,
	segment: TReleasesSegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.PRODUCT_RELEASES,
		request,
		async (admin: TAdminRequest): Promise<Response> => {
			const product = await requireProduct(admin.db, (await segment.params).id);
			return adminJson(admin, {
				releases: await listReleases(admin.db, product.id),
			});
		},
	);

export const POST = (
	request: Request,
	segment: TReleasesSegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.PRODUCT_RELEASES,
		request,
		async (admin: TAdminRequest): Promise<Response> => {
			const input = await readAdminInput(admin, adminReleaseInputSchema);
			const result = await publishProductRelease(
				admin.db,
				(await segment.params).id,
				input,
				admin.now,
			);
			return adminJson(admin, result, HTTP_STATUS.CREATED);
		},
	);
