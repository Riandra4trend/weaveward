import type { TMarketplaceProduct } from "@/lib/marketplace";
import {
	ADMIN_UPLOAD_KIND,
	ADMIN_UPLOAD_LIMIT,
	type TAdminAssetKind,
} from "@/lib/marketplace/admin/constants";
import type { TAssetStatus } from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { fillTemplate, formatBytes } from "../../_utils/format";
import { MEDIA_ASSET_ACCEPT, MEDIA_MESSAGE } from "./media-constants";

export type TAssetCardModel = {
	kind: TAdminAssetKind;
	title: string;
	hint: string;
	accept: string;
	objectKey: string | null;
	size: number | null;
	status: TAssetStatus;
};

const SHELL = MARKETPLACE_MESSAGE.ADMIN;
const LIMIT = { limit: formatBytes(ADMIN_UPLOAD_LIMIT.ASSET_MAX_BYTES) };

export const designCard = (product: TMarketplaceProduct): TAssetCardModel => ({
	kind: ADMIN_UPLOAD_KIND.DESIGN,
	title: SHELL.OPTION_DESIGN,
	hint: fillTemplate(MEDIA_MESSAGE.DESIGN_HINT, LIMIT),
	accept: MEDIA_ASSET_ACCEPT.DESIGN,
	objectKey: product.designObjectKey,
	size: product.designFileSize,
	status: product.figmaStatus,
});

export const sourceCard = (product: TMarketplaceProduct): TAssetCardModel => ({
	kind: ADMIN_UPLOAD_KIND.SOURCE,
	title: SHELL.OPTION_SOURCE,
	hint: fillTemplate(MEDIA_MESSAGE.SOURCE_HINT, LIMIT),
	accept: MEDIA_ASSET_ACCEPT.SOURCE,
	objectKey: product.sourceObjectKey,
	size: product.sourceFileSize,
	status: product.sourceStatus,
});
