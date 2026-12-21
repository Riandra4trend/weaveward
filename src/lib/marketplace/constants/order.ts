import { D } from "@mobily/ts-belt";

export const ORDER_STATUS = {
	PENDING: "pending",
	PAID: "paid",
	FAILED: "failed",
	EXPIRED: "expired",
	CANCELLED: "cancelled",
	REFUNDED: "refunded",
} as const;

export type TOrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];

export const ORDER_STATUSES: readonly TOrderStatus[] = D.values(ORDER_STATUS);

export const ORDER_NUMBER = {
	PREFIX: "WW",
	SEPARATOR: "-",
	RANDOM_LENGTH: 6,
	ALPHABET: "ABCDEFGHJKLMNPQRSTUVWXYZ23456789",
} as const;

export const CUSTOMER_STATUS = {
	ACTIVE: "active",
	DISABLED: "disabled",
} as const;

export type TCustomerStatus =
	(typeof CUSTOMER_STATUS)[keyof typeof CUSTOMER_STATUS];

export const CUSTOMER_STATUSES: readonly TCustomerStatus[] =
	D.values(CUSTOMER_STATUS);

export const TOKEN_PURPOSE = {
	VERIFY: "verify",
	RESET: "reset",
} as const;

export type TTokenPurpose = (typeof TOKEN_PURPOSE)[keyof typeof TOKEN_PURPOSE];

export const TOKEN_PURPOSES: readonly TTokenPurpose[] = D.values(TOKEN_PURPOSE);

export const DISCOUNT_KIND = {
	PERCENT: "percent",
	FIXED: "fixed",
} as const;

export type TDiscountKind = (typeof DISCOUNT_KIND)[keyof typeof DISCOUNT_KIND];

export const DISCOUNT_KINDS: readonly TDiscountKind[] = D.values(DISCOUNT_KIND);

export const ENTITLEMENT_KIND = {
	DESIGN: "design",
	SOURCE: "source",
} as const;

export type TEntitlementKind =
	(typeof ENTITLEMENT_KIND)[keyof typeof ENTITLEMENT_KIND];

export const ENTITLEMENT_KINDS: readonly TEntitlementKind[] =
	D.values(ENTITLEMENT_KIND);

export const ENTITLEMENT_STATUS = {
	PENDING: "pending",
	GRANTED: "granted",
	REVOKED: "revoked",
} as const;

export type TEntitlementStatus =
	(typeof ENTITLEMENT_STATUS)[keyof typeof ENTITLEMENT_STATUS];

export const DELIVERY_CHANNEL = {
	EMAIL: "email",
	DOWNLOAD: "download",
} as const;

export type TDeliveryChannel =
	(typeof DELIVERY_CHANNEL)[keyof typeof DELIVERY_CHANNEL];

export const DELIVERY_CHANNELS: readonly TDeliveryChannel[] =
	D.values(DELIVERY_CHANNEL);

export const DELIVERY_KIND = {
	RECEIPT: "receipt",
	DESIGN_FILE: "design_file",
	SOURCE_FILE: "source_file",
	BUNDLE: "bundle",
} as const;

export type TDeliveryKind = (typeof DELIVERY_KIND)[keyof typeof DELIVERY_KIND];

export const DELIVERY_KINDS: readonly TDeliveryKind[] = D.values(DELIVERY_KIND);

export const DELIVERY_STATUS = {
	PENDING: "pending",
	SENT: "sent",
	FAILED: "failed",
	MANUAL: "manual",
	SKIPPED: "skipped",
} as const;

export type TDeliveryStatus =
	(typeof DELIVERY_STATUS)[keyof typeof DELIVERY_STATUS];

export const DELIVERY_STATUSES: readonly TDeliveryStatus[] =
	D.values(DELIVERY_STATUS);

export const EMAIL_STATUS = {
	SENT: "sent",
	FAILED: "failed",
	SKIPPED: "skipped",
} as const;

export type TEmailStatus = (typeof EMAIL_STATUS)[keyof typeof EMAIL_STATUS];

export const EMAIL_STATUSES: readonly TEmailStatus[] = D.values(EMAIL_STATUS);

export const EMAIL_TEMPLATE = {
	VERIFY_EMAIL: "verify_email",
	RESET_PASSWORD: "reset_password",
	ORDER_RECEIPT: "order_receipt",
	FILE_DELIVERY: "file_delivery",
	PRODUCT_UPDATE: "product_update",
	OWNER_TASK: "owner_task",
	WELCOME: "welcome",
	ORDER_PENDING: "order_pending",
	PAYMENT_FAILED: "payment_failed",
	PAYMENT_EXPIRED: "payment_expired",
} as const;

export type TEmailTemplate =
	(typeof EMAIL_TEMPLATE)[keyof typeof EMAIL_TEMPLATE];

export const EMAIL_TEMPLATES: readonly TEmailTemplate[] =
	D.values(EMAIL_TEMPLATE);

export const PAYMENT_EVENT_ORIGIN = {
	NOTIFICATION: "notification",
	STATUS_SYNC: "status_sync",
} as const;

export type TPaymentEventOrigin =
	(typeof PAYMENT_EVENT_ORIGIN)[keyof typeof PAYMENT_EVENT_ORIGIN];

export const PAYMENT_EVENT_ORIGINS: readonly TPaymentEventOrigin[] =
	D.values(PAYMENT_EVENT_ORIGIN);
