import { LICENSE_TIER, updateLicense } from "@/lib/marketplace";
import {
	ADMIN_MARKETPLACE_API_ROUTE,
	adminJson,
	adminLicenseInputSchema,
	adminRoute,
	parseAdminInput,
	readAdminInput,
	type TAdminRequest,
} from "@/lib/marketplace/admin";
import { z } from "zod";

type TLicenseSegment = {
	params: Promise<{ tier: string }>;
};

const tierSchema = z.enum(LICENSE_TIER);

export const dynamic = "force-dynamic";

export const PUT = (
	request: Request,
	segment: TLicenseSegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.LICENSE,
		request,
		async (admin: TAdminRequest): Promise<Response> => {
			const tier = parseAdminInput(tierSchema, (await segment.params).tier);
			const input = await readAdminInput(admin, adminLicenseInputSchema);
			return adminJson(admin, {
				license: await updateLicense(admin.db, { ...input, tier }, admin.now),
			});
		},
	);
