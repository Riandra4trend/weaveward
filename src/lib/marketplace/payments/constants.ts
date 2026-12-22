import { D } from "@mobily/ts-belt";

export const PAYMENT_METHOD = {
	QRIS: "qris",
	VIRTUAL_ACCOUNT: "virtual_account",
	EWALLET: "ewallet",
	CARD: "card",
} as const;

export type TPaymentMethod =
	(typeof PAYMENT_METHOD)[keyof typeof PAYMENT_METHOD];

export const PAYMENT_METHODS: readonly TPaymentMethod[] =
	D.values(PAYMENT_METHOD);

export const SNAP_PAYMENT = {
	QRIS: "other_qris",
	BCA_VA: "bca_va",
	BNI_VA: "bni_va",
	BRI_VA: "bri_va",
	PERMATA_VA: "permata_va",
	MANDIRI_BILL: "echannel",
	CIMB_VA: "cimb_va",
	GOPAY: "gopay",
	SHOPEEPAY: "shopeepay",
	DANA: "dana",
	CARD: "credit_card",
} as const;

export type TSnapPayment = (typeof SNAP_PAYMENT)[keyof typeof SNAP_PAYMENT];

export const MIDTRANS_CURRENCY = "IDR";

export const SNAP_EXPIRY = {
	UNIT: "hour",
	DURATION: 24,
	MS: 86_400_000,
} as const;

export const SNAP_ITEM_LIMIT = {
	ID_MAX: 50,
	NAME_MAX: 50,
} as const;

export const SNAP_DISCOUNT_ITEM_ID = "DISCOUNT";

export const MIDTRANS_STATUS_CODE = {
	NOT_FOUND: "404",
} as const;

export const MIDTRANS_AUTH = {
	SCHEME: "Basic",
	SEPARATOR: ":",
} as const;

export const MIDTRANS_OPERATION = {
	SNAP_WRITE: "snap_transaction_create",
	STATUS_READ: "transaction_status_read",
} as const;

export type TMidtransOperation =
	(typeof MIDTRANS_OPERATION)[keyof typeof MIDTRANS_OPERATION];

export const MIDTRANS_KEY_SCOPE: Readonly<Record<TMidtransOperation, string>> =
	{
		[MIDTRANS_OPERATION.SNAP_WRITE]: "Snap Write",
		[MIDTRANS_OPERATION.STATUS_READ]: "Core API Read",
	};

export const FREE_ORDER_PAYMENT_TYPE = "free";

export const MIDTRANS_PAYMENT_TYPE = {
	CARD: "credit_card",
	BANK_TRANSFER: "bank_transfer",
	ECHANNEL: "echannel",
	QRIS: "qris",
	GOPAY: "gopay",
	SHOPEEPAY: "shopeepay",
	DANA: "dana",
} as const;

export const DANA_ENABLED_VALUE = "true";

export const PAYMENT_OUTCOME = {
	APPLIED: "applied",
	UNCHANGED: "unchanged",
	IGNORED: "ignored",
	DUPLICATE: "duplicate",
	AMOUNT_MISMATCH: "amount_mismatch",
	UNKNOWN_ORDER: "unknown_order",
	NOT_FOUND: "not_found",
} as const;

export type TPaymentOutcome =
	(typeof PAYMENT_OUTCOME)[keyof typeof PAYMENT_OUTCOME];
