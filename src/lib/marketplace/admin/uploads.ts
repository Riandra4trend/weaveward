import "server-only";
import { z } from "zod";
import { logger } from "@/lib/logger";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { HTTP_HEADER } from "@/shared/http";
import { MARKETPLACE_LOG_EVENT } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceConflict, marketplaceInvalid } from "../errors";
import { listPrices } from "../repository/prices";
import { requireProduct, updateProduct } from "../repository/products";
import type { TMarketplaceProduct, TProductUpdate } from "../schema/product";
import { marketplaceFileStorage } from "../storage";
import { marketplaceMediaUrl } from "./api-route";
import {
	ADMIN_UPLOAD_KIND,
	ADMIN_UPLOAD_LIMIT,
	type TAdminAssetKind,
	type TAdminImageKind,
} from "./constants";
import { productAssetKey, productImageKey } from "./media-key";
import { assetRemovalBlocked } from "./publish-guard";
import { readUploadBody } from "./upload-body";
import {
	assetNameRejection,
	assetRejection,
	detectImage,
	validatedAsset,
} from "./upload-validation";

export type TAdminImageUpload = {
	key: string;
	url: string;
	size: number;
};

const MESSAGE = MARKETPLACE_MESSAGE.ADMIN_ERROR;

export const imageKindSchema = z.enum([
	ADMIN_UPLOAD_KIND.THUMBNAIL,
	ADMIN_UPLOAD_KIND.GALLERY,
	ADMIN_UPLOAD_KIND.CAPTURE,
]);

export const assetKindSchema = z.enum([
	ADMIN_UPLOAD_KIND.DESIGN,
	ADMIN_UPLOAD_KIND.SOURCE,
]);

export const uploadFileNameSchema = z
	.string()
	.trim()
	.min(1)
	.max(ADMIN_UPLOAD_LIMIT.FILE_NAME_MAX);

const assetFields = (
	kind: TAdminAssetKind,
	key: string | null,
	size: number | null,
): TProductUpdate =>
	kind === ADMIN_UPLOAD_KIND.DESIGN
		? { designObjectKey: key, designFileSize: size }
		: { sourceObjectKey: key, sourceFileSize: size };

const currentAssetKey = (
	product: TMarketplaceProduct,
	kind: TAdminAssetKind,
): string | null =>
	kind === ADMIN_UPLOAD_KIND.DESIGN
		? product.designObjectKey
		: product.sourceObjectKey;

const discardObject = async (key: string | null): Promise<void> => {
	if (key === null) {
		return;
	}
	try {
		await marketplaceFileStorage().delete(key);
		logger.info(MARKETPLACE_LOG_EVENT.FILE_DELETED, { key });
	} catch (error) {
		logger.warn(MARKETPLACE_LOG_EVENT.STORAGE_UNAVAILABLE, { key, error });
	}
};

export const uploadProductImage = async (
	db: TMarketplaceDatabase,
	request: Request,
	productId: string,
	kind: TAdminImageKind,
	now: number,
): Promise<TAdminImageUpload> => {
	const product = await requireProduct(db, productId);
	const bytes = await readUploadBody(
		request,
		ADMIN_UPLOAD_LIMIT.IMAGE_MAX_BYTES,
	);
	const image = detectImage(
		bytes,
		request.headers.get(HTTP_HEADER.CONTENT_TYPE) ?? "",
	);
	if (!image) {
		throw marketplaceInvalid(MESSAGE.UPLOAD_IMAGE_INVALID);
	}
	const key = productImageKey(product.slug, kind, image.extension, now);
	await marketplaceFileStorage().put({
		key,
		contentType: image.contentType,
		bytes,
	});
	logger.info(MARKETPLACE_LOG_EVENT.FILE_STORED, { key, size: image.size });
	return { key, url: marketplaceMediaUrl(key), size: image.size };
};

export const uploadProductAsset = async (
	db: TMarketplaceDatabase,
	request: Request,
	productId: string,
	kind: TAdminAssetKind,
	fileName: string,
	now: number,
): Promise<TMarketplaceProduct> => {
	const product = await requireProduct(db, productId);
	const nameRejection = assetNameRejection(kind, fileName);
	if (nameRejection) {
		throw marketplaceInvalid(nameRejection);
	}
	const bytes = await readUploadBody(
		request,
		ADMIN_UPLOAD_LIMIT.ASSET_MAX_BYTES,
	);
	const rejection = assetRejection(kind, fileName, bytes);
	if (rejection) {
		throw marketplaceInvalid(rejection);
	}
	const asset = validatedAsset(kind, bytes);
	const key = productAssetKey(product.slug, kind, asset.extension, now);
	await marketplaceFileStorage().put({
		key,
		contentType: asset.contentType,
		bytes,
	});
	logger.info(MARKETPLACE_LOG_EVENT.FILE_STORED, { key, size: asset.size });
	const updated = await updateProduct(
		db,
		product.id,
		assetFields(kind, key, asset.size),
		now,
	);
	await discardObject(currentAssetKey(product, kind));
	return updated;
};

export const removeProductAsset = async (
	db: TMarketplaceDatabase,
	productId: string,
	kind: TAdminAssetKind,
	now: number,
): Promise<TMarketplaceProduct> => {
	const product = await requireProduct(db, productId);
	if (
		assetRemovalBlocked(
			product.status,
			product,
			await listPrices(db, product.id),
			kind,
		)
	) {
		throw marketplaceConflict(MESSAGE.FILE_REMOVE_PUBLISHED);
	}
	const updated = await updateProduct(
		db,
		product.id,
		assetFields(kind, null, null),
		now,
	);
	await discardObject(currentAssetKey(product, kind));
	return updated;
};
