import { logger } from "@/lib/logger";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { marketplaceDownloadApiPath } from "@/shared/marketplace-routes";
import { MARKETPLACE_LOG_EVENT } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import type { TDeliveryFile } from "../delivery-files";
import { createDownloadToken } from "../download-token";
import { marketplaceForbidden, marketplaceNotFound } from "../errors";
import { requireEntitlement } from "../repository/entitlements";
import { getProductById } from "../repository/products";
import { DOWNLOAD_ACCESS, downloadAccess, grantedFile } from "./access";
import type { TFulfilmentSettings } from "./deps";

export type TDownloadLink = {
	url: string;
	expiresAt: number;
};

export const downloadLinkFor = async (
	settings: TFulfilmentSettings,
	entitlementId: string,
	file: TDeliveryFile,
	now: number,
): Promise<TDownloadLink> => {
	const token = await createDownloadToken(
		{ entitlementId, objectKey: file.objectKey },
		settings.downloadSecret,
		now,
	);
	return {
		url: `${settings.siteOrigin}${marketplaceDownloadApiPath(token.token)}`,
		expiresAt: token.expiresAt,
	};
};

export const issueEntitlementLink = async (
	db: TMarketplaceDatabase,
	settings: TFulfilmentSettings,
	entitlementId: string,
	now: number,
): Promise<TDownloadLink> => {
	const entitlement = await requireEntitlement(db, entitlementId);
	const product = await getProductById(db, entitlement.productId);
	const file = grantedFile(entitlement, product);
	if (!file) {
		throw downloadAccess(entitlement, product, "") ===
			DOWNLOAD_ACCESS.NOT_GRANTED
			? marketplaceForbidden()
			: marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.FILE_NOT_FOUND);
	}
	const link = await downloadLinkFor(settings, entitlement.id, file, now);
	logger.info(MARKETPLACE_LOG_EVENT.DOWNLOAD_LINK_ISSUED, {
		entitlementId: entitlement.id,
		kind: entitlement.kind,
		expiresAt: link.expiresAt,
	});
	return link;
};
