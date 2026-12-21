import { match } from "ts-pattern";
import {
	ASSET_STATUS,
	CUSTOMER_STATUS,
	DELIVERY_KIND,
	DELIVERY_STATUS,
	EMAIL_STATUS,
	EMAIL_TEMPLATE,
	ENTITLEMENT_KIND,
	ENTITLEMENT_STATUS,
	LICENSE_TIER,
	ORDER_STATUS,
	PRODUCT_SOURCE,
	PRODUCT_STATUS,
	PURCHASE_OPTION,
	type TAssetStatus,
	type TCustomerStatus,
	type TDeliveryKind,
	type TDeliveryStatus,
	type TEmailStatus,
	type TEmailTemplate,
	type TEntitlementKind,
	type TEntitlementStatus,
	type TLicenseTier,
	type TOrderStatus,
	type TProductSource,
	type TProductStatus,
	type TPurchaseOption,
} from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";

const L = MARKETPLACE_MESSAGE.ADMIN;

export const productStatusLabel = (status: TProductStatus): string =>
	match(status)
		.with(PRODUCT_STATUS.DRAFT, (): string => L.STATUS_DRAFT)
		.with(PRODUCT_STATUS.PUBLISHED, (): string => L.STATUS_PUBLISHED)
		.with(PRODUCT_STATUS.ARCHIVED, (): string => L.STATUS_ARCHIVED)
		.exhaustive();

export const orderStatusLabel = (status: TOrderStatus): string =>
	match(status)
		.with(ORDER_STATUS.PENDING, (): string => L.ORDER_PENDING)
		.with(ORDER_STATUS.PAID, (): string => L.ORDER_PAID)
		.with(ORDER_STATUS.FAILED, (): string => L.ORDER_FAILED)
		.with(ORDER_STATUS.EXPIRED, (): string => L.ORDER_EXPIRED)
		.with(ORDER_STATUS.CANCELLED, (): string => L.ORDER_CANCELLED)
		.with(ORDER_STATUS.REFUNDED, (): string => L.ORDER_REFUNDED)
		.exhaustive();

export const sourceLabel = (source: TProductSource): string =>
	match(source)
		.with(PRODUCT_SOURCE.EXISTING, (): string => L.SOURCE_EXISTING)
		.with(PRODUCT_SOURCE.TEMPLATE, (): string => L.SOURCE_TEMPLATE)
		.exhaustive();

export const assetStatusLabel = (status: TAssetStatus): string =>
	match(status)
		.with(ASSET_STATUS.AVAILABLE, (): string => L.ASSET_AVAILABLE)
		.with(ASSET_STATUS.PENDING, (): string => L.ASSET_PENDING)
		.with(ASSET_STATUS.REVIEW, (): string => L.ASSET_REVIEW)
		.with(ASSET_STATUS.UNAVAILABLE, (): string => L.ASSET_UNAVAILABLE)
		.exhaustive();

export const optionLabel = (option: TPurchaseOption): string =>
	match(option)
		.with(PURCHASE_OPTION.DESIGN, (): string => L.OPTION_DESIGN)
		.with(PURCHASE_OPTION.SOURCE, (): string => L.OPTION_SOURCE)
		.with(PURCHASE_OPTION.BUNDLE, (): string => L.OPTION_BUNDLE)
		.exhaustive();

export const deliveryStatusLabel = (status: TDeliveryStatus): string =>
	match(status)
		.with(DELIVERY_STATUS.PENDING, (): string => L.DELIVERY_PENDING)
		.with(DELIVERY_STATUS.SENT, (): string => L.DELIVERY_SENT)
		.with(DELIVERY_STATUS.FAILED, (): string => L.DELIVERY_FAILED)
		.with(DELIVERY_STATUS.MANUAL, (): string => L.DELIVERY_MANUAL)
		.with(DELIVERY_STATUS.SKIPPED, (): string => L.DELIVERY_SKIPPED)
		.exhaustive();

export const deliveryKindLabel = (kind: TDeliveryKind): string =>
	match(kind)
		.with(DELIVERY_KIND.RECEIPT, (): string => L.KIND_RECEIPT)
		.with(DELIVERY_KIND.DESIGN_FILE, (): string => L.KIND_DESIGN_FILE)
		.with(DELIVERY_KIND.SOURCE_FILE, (): string => L.KIND_SOURCE_FILE)
		.with(DELIVERY_KIND.BUNDLE, (): string => L.KIND_BUNDLE)
		.exhaustive();

export const emailStatusLabel = (status: TEmailStatus): string =>
	match(status)
		.with(EMAIL_STATUS.SENT, (): string => L.EMAIL_SENT)
		.with(EMAIL_STATUS.FAILED, (): string => L.EMAIL_FAILED)
		.with(EMAIL_STATUS.SKIPPED, (): string => L.EMAIL_SKIPPED)
		.exhaustive();

export const emailTemplateLabel = (template: TEmailTemplate): string =>
	match(template)
		.with(EMAIL_TEMPLATE.VERIFY_EMAIL, (): string => L.TEMPLATE_VERIFY_EMAIL)
		.with(
			EMAIL_TEMPLATE.RESET_PASSWORD,
			(): string => L.TEMPLATE_RESET_PASSWORD,
		)
		.with(EMAIL_TEMPLATE.ORDER_RECEIPT, (): string => L.TEMPLATE_ORDER_RECEIPT)
		.with(EMAIL_TEMPLATE.FILE_DELIVERY, (): string => L.TEMPLATE_FILE_DELIVERY)
		.with(
			EMAIL_TEMPLATE.PRODUCT_UPDATE,
			(): string => L.TEMPLATE_PRODUCT_UPDATE,
		)
		.with(EMAIL_TEMPLATE.OWNER_TASK, (): string => L.TEMPLATE_OWNER_TASK)
		.with(EMAIL_TEMPLATE.WELCOME, (): string => L.TEMPLATE_WELCOME)
		.with(EMAIL_TEMPLATE.ORDER_PENDING, (): string => L.TEMPLATE_ORDER_PENDING)
		.with(
			EMAIL_TEMPLATE.PAYMENT_FAILED,
			(): string => L.TEMPLATE_PAYMENT_FAILED,
		)
		.with(
			EMAIL_TEMPLATE.PAYMENT_EXPIRED,
			(): string => L.TEMPLATE_PAYMENT_EXPIRED,
		)
		.exhaustive();

export const entitlementStatusLabel = (status: TEntitlementStatus): string =>
	match(status)
		.with(ENTITLEMENT_STATUS.PENDING, (): string => L.ENTITLEMENT_PENDING)
		.with(ENTITLEMENT_STATUS.GRANTED, (): string => L.ENTITLEMENT_GRANTED)
		.with(ENTITLEMENT_STATUS.REVOKED, (): string => L.ENTITLEMENT_REVOKED)
		.exhaustive();

export const entitlementKindLabel = (kind: TEntitlementKind): string =>
	match(kind)
		.with(ENTITLEMENT_KIND.DESIGN, (): string => L.ENTITLEMENT_DESIGN)
		.with(ENTITLEMENT_KIND.SOURCE, (): string => L.ENTITLEMENT_SOURCE)
		.exhaustive();

export const customerStatusLabel = (status: TCustomerStatus): string =>
	match(status)
		.with(CUSTOMER_STATUS.ACTIVE, (): string => L.CUSTOMER_ACTIVE)
		.with(CUSTOMER_STATUS.DISABLED, (): string => L.CUSTOMER_DISABLED)
		.exhaustive();

export const licenseLabel = (tier: TLicenseTier): string =>
	match(tier)
		.with(LICENSE_TIER.PERSONAL, (): string => L.LICENSE_PERSONAL)
		.with(LICENSE_TIER.COMMERCIAL, (): string => L.LICENSE_COMMERCIAL)
		.with(LICENSE_TIER.EXTENDED, (): string => L.LICENSE_EXTENDED)
		.with(LICENSE_TIER.AGENCY, (): string => L.LICENSE_AGENCY)
		.exhaustive();
