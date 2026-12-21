import "server-only";
import type { TOrderStatus } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import type { TMarketplaceCustomerSummary } from "../schema/account";
import type {
	TMarketplaceDelivery,
	TMarketplaceRelease,
} from "../schema/fulfilment";
import { fulfilmentDeps, fulfilmentSettings } from "./deps";
import { issueEntitlementLink, type TDownloadLink } from "./links";
import { sendPendingOrderNotice } from "./notices";
import { notifyDeletionRequest } from "./owner";
import { sendReleaseEmails } from "./product-updates";
import { retryOrderDelivery } from "./retry";
import { handleStatusChange } from "./status-change";

export {
	customerEntitlementAccess,
	DOWNLOAD_ACCESS,
	downloadAccess,
	ENTITLEMENT_ACCESS,
	type TDownloadAccess,
	type TEntitlementAccess,
} from "./access";
export { attachmentFilename } from "./attachments";
export type { TFulfilmentDeps, TFulfilmentSettings } from "./deps";
export type { TDownloadLink } from "./links";

export const handleOrderStatusChange = (
	db: TMarketplaceDatabase,
	orderId: string,
	previous: TOrderStatus,
	now: number,
): Promise<void> =>
	handleStatusChange(fulfilmentDeps(db), orderId, previous, now);

export const retryDelivery = (
	db: TMarketplaceDatabase,
	deliveryId: string,
	now: number,
): Promise<TMarketplaceDelivery> =>
	retryOrderDelivery(fulfilmentDeps(db), deliveryId, now);

export const issueDownloadLink = (
	db: TMarketplaceDatabase,
	entitlementId: string,
	now: number,
): Promise<TDownloadLink> =>
	issueEntitlementLink(db, fulfilmentSettings(), entitlementId, now);

export const sendOrderConfirmation = (
	db: TMarketplaceDatabase,
	orderId: string,
	now: number,
): Promise<void> => sendPendingOrderNotice(fulfilmentDeps(db), orderId, now);

export const sendProductUpdateEmails = (
	db: TMarketplaceDatabase,
	release: TMarketplaceRelease,
	now: number,
): Promise<number> => sendReleaseEmails(fulfilmentDeps(db), release, now);

export const notifyAccountDeletionRequest = (
	db: TMarketplaceDatabase,
	customer: TMarketplaceCustomerSummary,
	reason: string,
	now: number,
): Promise<void> =>
	notifyDeletionRequest(fulfilmentDeps(db), customer, reason, now);
