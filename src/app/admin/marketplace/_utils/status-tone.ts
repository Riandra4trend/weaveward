import { match } from "ts-pattern";
import {
	ASSET_STATUS,
	CUSTOMER_STATUS,
	DELIVERY_STATUS,
	EMAIL_STATUS,
	ENTITLEMENT_STATUS,
	ORDER_STATUS,
	PRODUCT_STATUS,
	type TAssetStatus,
	type TCustomerStatus,
	type TDeliveryStatus,
	type TEmailStatus,
	type TEntitlementStatus,
	type TOrderStatus,
	type TProductStatus,
} from "@/lib/marketplace/constants";
import { PILL_TONE, type TPillTone } from "../_constants/tone";

export const productStatusTone = (status: TProductStatus): TPillTone =>
	match(status)
		.with(PRODUCT_STATUS.PUBLISHED, (): TPillTone => PILL_TONE.SUCCESS)
		.with(PRODUCT_STATUS.DRAFT, (): TPillTone => PILL_TONE.WARNING)
		.with(PRODUCT_STATUS.ARCHIVED, (): TPillTone => PILL_TONE.NEUTRAL)
		.exhaustive();

export const orderStatusTone = (status: TOrderStatus): TPillTone =>
	match(status)
		.with(ORDER_STATUS.PAID, (): TPillTone => PILL_TONE.SUCCESS)
		.with(ORDER_STATUS.PENDING, (): TPillTone => PILL_TONE.INFO)
		.with(ORDER_STATUS.REFUNDED, (): TPillTone => PILL_TONE.WARNING)
		.with(ORDER_STATUS.FAILED, (): TPillTone => PILL_TONE.DANGER)
		.with(
			ORDER_STATUS.EXPIRED,
			ORDER_STATUS.CANCELLED,
			(): TPillTone => PILL_TONE.NEUTRAL,
		)
		.exhaustive();

export const assetStatusTone = (status: TAssetStatus): TPillTone =>
	match(status)
		.with(ASSET_STATUS.AVAILABLE, (): TPillTone => PILL_TONE.SUCCESS)
		.with(ASSET_STATUS.PENDING, (): TPillTone => PILL_TONE.INFO)
		.with(ASSET_STATUS.REVIEW, (): TPillTone => PILL_TONE.WARNING)
		.with(ASSET_STATUS.UNAVAILABLE, (): TPillTone => PILL_TONE.NEUTRAL)
		.exhaustive();

export const deliveryStatusTone = (status: TDeliveryStatus): TPillTone =>
	match(status)
		.with(DELIVERY_STATUS.SENT, (): TPillTone => PILL_TONE.SUCCESS)
		.with(DELIVERY_STATUS.PENDING, (): TPillTone => PILL_TONE.INFO)
		.with(DELIVERY_STATUS.FAILED, (): TPillTone => PILL_TONE.DANGER)
		.with(DELIVERY_STATUS.MANUAL, (): TPillTone => PILL_TONE.WARNING)
		.with(DELIVERY_STATUS.SKIPPED, (): TPillTone => PILL_TONE.NEUTRAL)
		.exhaustive();

export const emailStatusTone = (status: TEmailStatus): TPillTone =>
	match(status)
		.with(EMAIL_STATUS.SENT, (): TPillTone => PILL_TONE.SUCCESS)
		.with(EMAIL_STATUS.FAILED, (): TPillTone => PILL_TONE.DANGER)
		.with(EMAIL_STATUS.SKIPPED, (): TPillTone => PILL_TONE.NEUTRAL)
		.exhaustive();

export const entitlementStatusTone = (status: TEntitlementStatus): TPillTone =>
	match(status)
		.with(ENTITLEMENT_STATUS.GRANTED, (): TPillTone => PILL_TONE.SUCCESS)
		.with(ENTITLEMENT_STATUS.PENDING, (): TPillTone => PILL_TONE.INFO)
		.with(ENTITLEMENT_STATUS.REVOKED, (): TPillTone => PILL_TONE.DANGER)
		.exhaustive();

export const customerStatusTone = (status: TCustomerStatus): TPillTone =>
	match(status)
		.with(CUSTOMER_STATUS.ACTIVE, (): TPillTone => PILL_TONE.SUCCESS)
		.with(CUSTOMER_STATUS.DISABLED, (): TPillTone => PILL_TONE.DANGER)
		.exhaustive();
