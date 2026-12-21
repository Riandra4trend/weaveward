import { A } from "@mobily/ts-belt";
import {
	deleteRelease,
	listReleases,
	marketplaceNotFound,
	type TMarketplaceRelease,
} from "@/lib/marketplace";
import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminRoute,
	type TAdminRequest,
} from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";

type TReleaseSegment = {
	params: Promise<{ id: string; releaseId: string }>;
};

export const dynamic = "force-dynamic";

export const DELETE = (
	request: Request,
	segment: TReleaseSegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.PRODUCT_RELEASE,
		request,
		async (admin: TAdminRequest): Promise<Response> => {
			const params = await segment.params;
			const owned = A.some(
				await listReleases(admin.db, params.id),
				(release: TMarketplaceRelease): boolean =>
					release.id === params.releaseId,
			);
			if (!owned) {
				throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.PRODUCT_NOT_FOUND);
			}
			await deleteRelease(admin.db, params.releaseId);
			return adminJson(admin, { deleted: true });
		},
	);
