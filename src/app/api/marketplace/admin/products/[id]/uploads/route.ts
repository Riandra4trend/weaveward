import {
	ADMIN_MARKETPLACE_API_ROUTE,
	ADMIN_UPLOAD_PARAM,
	adminJson,
	adminRoute,
	assetKindSchema,
	imageKindSchema,
	parseAdminInput,
	removeProductAsset,
	type TAdminRequest,
	uploadFileNameSchema,
	uploadProductAsset,
	uploadProductImage,
} from "@/lib/marketplace/admin";
import { HTTP_STATUS } from "@/shared/http";

type TUploadSegment = {
	params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

const paramOf = (request: Request, name: string): string | null =>
	new URL(request.url).searchParams.get(name);

export const POST = (
	request: Request,
	segment: TUploadSegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.PRODUCT_UPLOADS,
		request,
		async (admin: TAdminRequest): Promise<Response> => {
			const id = (await segment.params).id;
			const kind = paramOf(request, ADMIN_UPLOAD_PARAM.KIND);
			const image = imageKindSchema.safeParse(kind);
			if (image.success) {
				const upload = await uploadProductImage(
					admin.db,
					request,
					id,
					image.data,
					admin.now,
				);
				return adminJson(admin, { image: upload }, HTTP_STATUS.CREATED);
			}
			const product = await uploadProductAsset(
				admin.db,
				request,
				id,
				parseAdminInput(assetKindSchema, kind),
				parseAdminInput(
					uploadFileNameSchema,
					paramOf(request, ADMIN_UPLOAD_PARAM.NAME),
				),
				admin.now,
			);
			return adminJson(admin, { product }, HTTP_STATUS.CREATED);
		},
	);

export const DELETE = (
	request: Request,
	segment: TUploadSegment,
): Promise<Response> =>
	adminRoute(
		ADMIN_MARKETPLACE_API_ROUTE.PRODUCT_UPLOADS,
		request,
		async (admin: TAdminRequest): Promise<Response> => {
			const kind = parseAdminInput(
				assetKindSchema,
				paramOf(request, ADMIN_UPLOAD_PARAM.KIND),
			);
			const product = await removeProductAsset(
				admin.db,
				(await segment.params).id,
				kind,
				admin.now,
			);
			return adminJson(admin, { product });
		},
	);
