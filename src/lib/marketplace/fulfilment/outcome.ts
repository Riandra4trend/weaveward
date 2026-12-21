import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import {
	DELIVERY_KIND,
	DELIVERY_STATUS,
	EMAIL_STATUS,
	ENTITLEMENT_KIND,
	type TDeliveryStatus,
	type TEntitlementKind,
} from "../constants";
import type { TEmailOutcome } from "../email/types";
import type { TFileDeliveryKind } from "../email/templates/delivery";
import { recordDeliveryAttempt } from "../repository/deliveries";
import type { TMarketplaceDelivery } from "../schema/fulfilment";
import type { TFulfilmentDeps } from "./deps";

export const FULFILMENT_REASON = {
	FILE_MISSING: "file_missing",
	DOWNLOAD_NOT_CONFIGURED: "download_not_configured",
	NOTHING_GRANTED: "no_granted_entitlements",
	ORDER_NOT_PAID: "order_not_paid",
} as const;

export const deliveryStatusFor = (outcome: TEmailOutcome): TDeliveryStatus =>
	match(outcome.status)
		.with(EMAIL_STATUS.SENT, (): TDeliveryStatus => DELIVERY_STATUS.SENT)
		.with(EMAIL_STATUS.SKIPPED, (): TDeliveryStatus => DELIVERY_STATUS.SKIPPED)
		.with(EMAIL_STATUS.FAILED, (): TDeliveryStatus => DELIVERY_STATUS.FAILED)
		.exhaustive();

export const recordEmailAttempt = (
	deps: TFulfilmentDeps,
	delivery: TMarketplaceDelivery,
	outcome: TEmailOutcome,
	now: number,
): Promise<TMarketplaceDelivery> =>
	recordDeliveryAttempt(
		deps.db,
		delivery.id,
		{ status: deliveryStatusFor(outcome), error: outcome.error },
		now,
	);

export const isDeliveryDone = (delivery: TMarketplaceDelivery): boolean =>
	delivery.status === DELIVERY_STATUS.SENT ||
	delivery.status === DELIVERY_STATUS.SKIPPED;

export const fileDeliveryKind = (
	kinds: readonly TEntitlementKind[],
): TFileDeliveryKind =>
	match([
		A.includes(kinds, ENTITLEMENT_KIND.DESIGN),
		A.includes(kinds, ENTITLEMENT_KIND.SOURCE),
	])
		.with([true, false], (): TFileDeliveryKind => DELIVERY_KIND.DESIGN_FILE)
		.with([false, true], (): TFileDeliveryKind => DELIVERY_KIND.SOURCE_FILE)
		.otherwise((): TFileDeliveryKind => DELIVERY_KIND.BUNDLE);

export const entitlementDeliveryKind = (
	kind: TEntitlementKind,
): TFileDeliveryKind =>
	kind === ENTITLEMENT_KIND.DESIGN
		? DELIVERY_KIND.DESIGN_FILE
		: DELIVERY_KIND.SOURCE_FILE;

export const emailIdempotencyKey = (delivery: TMarketplaceDelivery): string =>
	`${delivery.id}-${delivery.attempts}`;
