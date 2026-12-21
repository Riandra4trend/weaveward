import { logger } from "@/lib/logger";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ENTITLEMENT_KIND,
	MARKETPLACE_LOG_EVENT,
	MARKETPLACE_RATE_BUCKET,
	MARKETPLACE_RATE_LIMIT,
	type TEntitlementKind,
} from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import {
	DOWNLOAD_TOKEN_REJECTION,
	verifyDownloadToken,
} from "../download-token";
import { marketplaceForbidden, marketplaceNotFound } from "../errors";
import { getEntitlement } from "../repository/entitlements";
import { getProductById } from "../repository/products";
import { rateLimitBucket, reserveRateLimit } from "../repository/rate-limits";
import type {
	TMarketplaceFile,
	TMarketplaceFileStorage,
} from "../storage/types";
import {
	customerEntitlementAccess,
	DOWNLOAD_ACCESS,
	downloadAccess,
	ENTITLEMENT_ACCESS,
} from "./access";
import { attachmentFilename } from "./attachments";
import type { TFulfilmentSettings } from "./deps";
import { issueEntitlementLink, type TDownloadLink } from "./links";

export const DOWNLOAD_REJECTION = {
	EXPIRED: "expired",
	INVALID: "invalid",
	UNAVAILABLE: "unavailable",
	RATE_LIMITED: "rate_limited",
} as const;

export type TDownloadRejection =
	(typeof DOWNLOAD_REJECTION)[keyof typeof DOWNLOAD_REJECTION];

export type TDownloadResult =
	| {
			served: true;
			file: TMarketplaceFile;
			filename: string;
			kind: TEntitlementKind;
	  }
	| { served: false; rejection: TDownloadRejection };

export const DOWNLOAD_CONTENT_TYPE = {
	DESIGN: "application/octet-stream",
	SOURCE: "application/zip",
} as const;

export const downloadContentType = (kind: TEntitlementKind): string =>
	kind === ENTITLEMENT_KIND.DESIGN
		? DOWNLOAD_CONTENT_TYPE.DESIGN
		: DOWNLOAD_CONTENT_TYPE.SOURCE;

const rejected = (
	rejection: TDownloadRejection,
	reason: string,
): TDownloadResult => {
	logger.info(MARKETPLACE_LOG_EVENT.DOWNLOAD_REJECTED, { rejection, reason });
	return { served: false, rejection };
};

export const resolveDownload = async (
	db: TMarketplaceDatabase,
	storage: TMarketplaceFileStorage,
	secret: string,
	token: string,
	now: number,
): Promise<TDownloadResult> => {
	const verified = await verifyDownloadToken(token, secret, now);
	if (!verified.valid) {
		return rejected(
			verified.reason === DOWNLOAD_TOKEN_REJECTION.EXPIRED
				? DOWNLOAD_REJECTION.EXPIRED
				: DOWNLOAD_REJECTION.INVALID,
			verified.reason,
		);
	}
	const entitlement = await getEntitlement(db, verified.claims.entitlementId);
	const product = entitlement
		? await getProductById(db, entitlement.productId)
		: null;
	const access = downloadAccess(
		entitlement,
		product,
		verified.claims.objectKey,
	);
	if (access !== DOWNLOAD_ACCESS.ALLOWED || !entitlement || !product) {
		return rejected(DOWNLOAD_REJECTION.UNAVAILABLE, access);
	}
	const bucket = rateLimitBucket(
		MARKETPLACE_RATE_BUCKET.DOWNLOAD,
		entitlement.id,
	);
	if (
		!(await reserveRateLimit(db, bucket, MARKETPLACE_RATE_LIMIT.DOWNLOAD, now))
	) {
		return rejected(
			DOWNLOAD_REJECTION.RATE_LIMITED,
			MARKETPLACE_RATE_BUCKET.DOWNLOAD,
		);
	}
	const file = await storage.get(verified.claims.objectKey);
	if (!file) {
		return rejected(
			DOWNLOAD_REJECTION.UNAVAILABLE,
			DOWNLOAD_ACCESS.FILE_MISSING,
		);
	}
	logger.info(MARKETPLACE_LOG_EVENT.DOWNLOAD_SERVED, {
		entitlementId: entitlement.id,
		kind: entitlement.kind,
		bytes: file.size,
	});
	return {
		served: true,
		file,
		filename: attachmentFilename(product.slug, entitlement.kind),
		kind: entitlement.kind,
	};
};

export const issueCustomerDownload = async (
	db: TMarketplaceDatabase,
	settings: TFulfilmentSettings,
	customerId: string,
	entitlementId: string,
	now: number,
): Promise<TDownloadLink> => {
	const entitlement = await getEntitlement(db, entitlementId);
	const access = entitlement
		? customerEntitlementAccess(entitlement, customerId)
		: ENTITLEMENT_ACCESS.NOT_OWNER;
	if (access === ENTITLEMENT_ACCESS.NOT_OWNER) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.ENTITLEMENT_NOT_FOUND);
	}
	if (access === ENTITLEMENT_ACCESS.NOT_GRANTED) {
		throw marketplaceForbidden();
	}
	return issueEntitlementLink(db, settings, entitlementId, now);
};
