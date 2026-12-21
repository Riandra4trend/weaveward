import { A, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { isCmsMediaMime } from "@/lib/cms/constants";
import type { TMarketplaceProduct } from "@/lib/marketplace";
import type { TAdminImageUpload } from "@/lib/marketplace/admin";
import {
	ADMIN_FILE_EXTENSION,
	ADMIN_UPLOAD_KIND,
	ADMIN_UPLOAD_LIMIT,
	type TAdminAssetKind,
} from "@/lib/marketplace/admin/constants";
import {
	ADMIN_API_SEGMENT,
	ADMIN_UPLOAD_PARAM,
	adminApiPath,
} from "@/lib/marketplace/admin/api-route";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { fillTemplate, formatBytes } from "../../_utils/format";
import { MEDIA_MESSAGE } from "./media-constants";

export type TImageUploadResponse = {
	image: TAdminImageUpload;
};

export type TAssetUploadResponse = {
	product: TMarketplaceProduct;
};

const ERROR = MARKETPLACE_MESSAGE.ADMIN_ERROR;
const EXTENSION_SEPARATOR = ".";

export const MEDIA_IMAGE_HINT = fillTemplate(MEDIA_MESSAGE.IMAGE_HINT, {
	limit: formatBytes(ADMIN_UPLOAD_LIMIT.IMAGE_MAX_BYTES),
});

export const mediaFileExtension = (fileName: string): string => {
	const parts = S.split(S.toLowerCase(S.trim(fileName)), EXTENSION_SEPARATOR);
	return A.length(parts) > 1 ? (A.last(parts) ?? "") : "";
};

const sizeProblem = (
	size: number,
	maxBytes: number,
	tooLarge: string,
): string | null =>
	match(size)
		.when(
			(value: number): boolean => value <= 0,
			(): string => ERROR.UPLOAD_EMPTY,
		)
		.when(
			(value: number): boolean => value > maxBytes,
			(): string => tooLarge,
		)
		.otherwise((): null => null);

export const imageFileProblem = (file: File): string | null =>
	isCmsMediaMime(file.type)
		? sizeProblem(
				file.size,
				ADMIN_UPLOAD_LIMIT.IMAGE_MAX_BYTES,
				ERROR.UPLOAD_TOO_LARGE_IMAGE,
			)
		: ERROR.UPLOAD_IMAGE_INVALID;

const assetExtension = (kind: TAdminAssetKind): string =>
	match(kind)
		.with(ADMIN_UPLOAD_KIND.DESIGN, (): string => ADMIN_FILE_EXTENSION.FIG)
		.with(ADMIN_UPLOAD_KIND.SOURCE, (): string => ADMIN_FILE_EXTENSION.ZIP)
		.exhaustive();

const assetExtensionMessage = (kind: TAdminAssetKind): string =>
	match(kind)
		.with(ADMIN_UPLOAD_KIND.DESIGN, (): string => ERROR.UPLOAD_DESIGN_EXTENSION)
		.with(ADMIN_UPLOAD_KIND.SOURCE, (): string => ERROR.UPLOAD_SOURCE_EXTENSION)
		.exhaustive();

export const assetFileProblem = (
	kind: TAdminAssetKind,
	file: File,
): string | null =>
	mediaFileExtension(file.name) === assetExtension(kind)
		? sizeProblem(
				file.size,
				ADMIN_UPLOAD_LIMIT.ASSET_MAX_BYTES,
				ERROR.UPLOAD_TOO_LARGE_ASSET,
			)
		: assetExtensionMessage(kind);

export const assetRemovePath = (
	productId: string,
	kind: TAdminAssetKind,
): string =>
	`${adminApiPath(ADMIN_API_SEGMENT.PRODUCTS, productId, ADMIN_API_SEGMENT.UPLOADS)}?${new URLSearchParams(
		{ [ADMIN_UPLOAD_PARAM.KIND]: kind },
	).toString()}`;
