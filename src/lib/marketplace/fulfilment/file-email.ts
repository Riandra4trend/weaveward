import { A } from "@mobily/ts-belt";
import { logger } from "@/lib/logger";
import {
	DELIVERY_STATUS,
	EMAIL_TEMPLATE,
	ENTITLEMENT_STATUS,
	MARKETPLACE_LOG_EVENT,
	type TEntitlementKind,
} from "../constants";
import type { TDeliveryFile } from "../delivery-files";
import { sendMarketplaceEmail } from "../email/send";
import {
	fileDeliveryEmail,
	type TDeliveryEmailFile,
} from "../email/templates/delivery";
import { recordDeliveryAttempt } from "../repository/deliveries";
import type {
	TMarketplaceDelivery,
	TMarketplaceEntitlement,
} from "../schema/fulfilment";
import { grantedFile } from "./access";
import {
	attachmentFilename,
	loadAttachments,
	type TNamedDeliveryFile,
} from "./attachments";
import type { TFulfilmentDeps } from "./deps";
import { downloadLinkFor } from "./links";
import type { TOrderContext } from "./order-context";
import {
	emailIdempotencyKey,
	FULFILMENT_REASON,
	fileDeliveryKind,
	recordEmailAttempt,
} from "./outcome";

type TResolvedFile = {
	entitlement: TMarketplaceEntitlement;
	productName: string;
	productSlug: string;
	file: TDeliveryFile | null;
};

const resolveFiles = (
	context: TOrderContext,
	entitlements: readonly TMarketplaceEntitlement[],
): readonly TResolvedFile[] =>
	A.map(
		A.filter(
			entitlements,
			(entitlement: TMarketplaceEntitlement): boolean =>
				entitlement.status === ENTITLEMENT_STATUS.GRANTED,
		),
		(entitlement: TMarketplaceEntitlement): TResolvedFile => {
			const product = context.products[entitlement.productId] ?? null;
			return {
				entitlement,
				productName: product?.name ?? entitlement.productId,
				productSlug: product?.slug ?? entitlement.productId,
				file: grantedFile(entitlement, product),
			};
		},
	);

const emailFile = async (
	deps: TFulfilmentDeps,
	resolved: TResolvedFile,
	now: number,
): Promise<TDeliveryEmailFile> => {
	const link = resolved.file
		? await downloadLinkFor(
				deps.settings,
				resolved.entitlement.id,
				resolved.file,
				now,
			)
		: null;
	return {
		productName: resolved.productName,
		fileName: attachmentFilename(
			resolved.productSlug,
			resolved.entitlement.kind,
		),
		sizeBytes: resolved.file?.size ?? null,
		kind: resolved.entitlement.kind,
		url: link?.url ?? null,
		expiresAt: link?.expiresAt ?? null,
	};
};

const namedFiles = (
	resolved: readonly TResolvedFile[],
): readonly TNamedDeliveryFile[] =>
	A.filterMap(
		resolved,
		(value: TResolvedFile): TNamedDeliveryFile | undefined =>
			value.file
				? { ...value.file, productSlug: value.productSlug }
				: undefined,
	);

export const sendFileEmail = async (
	deps: TFulfilmentDeps,
	context: TOrderContext,
	entitlements: readonly TMarketplaceEntitlement[],
	delivery: TMarketplaceDelivery,
	now: number,
): Promise<TMarketplaceDelivery> => {
	const resolved = resolveFiles(context, entitlements);
	if (A.isEmpty(resolved)) {
		return recordDeliveryAttempt(
			deps.db,
			delivery.id,
			{
				status: DELIVERY_STATUS.SKIPPED,
				error: FULFILMENT_REASON.NOTHING_GRANTED,
			},
			now,
		);
	}
	const available = namedFiles(resolved);
	if (A.isNotEmpty(available) && deps.settings.downloadSecret === "") {
		logger.warn(MARKETPLACE_LOG_EVENT.MISCONFIGURED, {
			reason: FULFILMENT_REASON.DOWNLOAD_NOT_CONFIGURED,
			deliveryId: delivery.id,
		});
		return recordDeliveryAttempt(
			deps.db,
			delivery.id,
			{
				status: DELIVERY_STATUS.FAILED,
				error: FULFILMENT_REASON.DOWNLOAD_NOT_CONFIGURED,
			},
			now,
		);
	}
	const files = await Promise.all(
		A.map(
			resolved,
			(value: TResolvedFile): Promise<TDeliveryEmailFile> =>
				emailFile(deps, value, now),
		),
	);
	const loaded = await loadAttachments(deps.storage, available);
	const content = fileDeliveryEmail({
		name: context.name,
		orderNumber: context.order.orderNumber,
		kind: fileDeliveryKind(
			A.map(
				resolved,
				(value: TResolvedFile): TEntitlementKind => value.entitlement.kind,
			),
		),
		files,
		attached: A.isNotEmpty(loaded.attachments),
		dashboardUrl: context.dashboardUrl,
	});
	const outcome = await sendMarketplaceEmail(
		deps.db,
		{
			...content,
			to: context.order.email,
			template: EMAIL_TEMPLATE.FILE_DELIVERY,
			idempotencyKey: emailIdempotencyKey(delivery),
			orderId: context.order.id,
			customerId: context.order.customerId,
			deliveryId: delivery.id,
			attachments: loaded.attachments,
			attachmentBytes: loaded.bytes,
		},
		now,
		deps.mailer,
	);
	return recordEmailAttempt(deps, delivery, outcome, now);
};
