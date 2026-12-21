import { match } from "ts-pattern";
import { ENTITLEMENT_STATUS } from "../constants";
import {
	productFile,
	type TDeliveryFile,
	type TProductFiles,
} from "../delivery-files";
import type { TMarketplaceEntitlement } from "../schema/fulfilment";

export const ENTITLEMENT_ACCESS = {
	ALLOWED: "allowed",
	NOT_OWNER: "not_owner",
	NOT_GRANTED: "not_granted",
} as const;

export type TEntitlementAccess =
	(typeof ENTITLEMENT_ACCESS)[keyof typeof ENTITLEMENT_ACCESS];

export const DOWNLOAD_ACCESS = {
	ALLOWED: "allowed",
	MISSING: "missing",
	NOT_GRANTED: "not_granted",
	FILE_REPLACED: "file_replaced",
	FILE_MISSING: "file_missing",
} as const;

export type TDownloadAccess =
	(typeof DOWNLOAD_ACCESS)[keyof typeof DOWNLOAD_ACCESS];

export const customerEntitlementAccess = (
	entitlement: TMarketplaceEntitlement,
	customerId: string,
): TEntitlementAccess =>
	match(entitlement)
		.when(
			(value): boolean => value.customerId !== customerId,
			(): TEntitlementAccess => ENTITLEMENT_ACCESS.NOT_OWNER,
		)
		.when(
			(value): boolean => value.status !== ENTITLEMENT_STATUS.GRANTED,
			(): TEntitlementAccess => ENTITLEMENT_ACCESS.NOT_GRANTED,
		)
		.otherwise((): TEntitlementAccess => ENTITLEMENT_ACCESS.ALLOWED);

export const grantedFile = (
	entitlement: TMarketplaceEntitlement,
	product: TProductFiles | null,
): TDeliveryFile | null =>
	entitlement.status === ENTITLEMENT_STATUS.GRANTED && product
		? productFile(product, entitlement.kind)
		: null;

export const downloadAccess = (
	entitlement: TMarketplaceEntitlement | null,
	product: TProductFiles | null,
	claimedKey: string,
): TDownloadAccess => {
	if (!entitlement) {
		return DOWNLOAD_ACCESS.MISSING;
	}
	if (entitlement.status !== ENTITLEMENT_STATUS.GRANTED) {
		return DOWNLOAD_ACCESS.NOT_GRANTED;
	}
	return match(grantedFile(entitlement, product))
		.with(null, (): TDownloadAccess => DOWNLOAD_ACCESS.FILE_MISSING)
		.when(
			(value): boolean => value.objectKey !== claimedKey,
			(): TDownloadAccess => DOWNLOAD_ACCESS.FILE_REPLACED,
		)
		.otherwise((): TDownloadAccess => DOWNLOAD_ACCESS.ALLOWED);
};
