import { D } from "@mobily/ts-belt";

export const MIDTRANS_ENVIRONMENT = {
	SANDBOX: "sandbox",
	PRODUCTION: "production",
} as const;

export type TMidtransEnvironment =
	(typeof MIDTRANS_ENVIRONMENT)[keyof typeof MIDTRANS_ENVIRONMENT];

export const MIDTRANS_ORIGIN = {
	APP_PRODUCTION: "https://app.midtrans.com",
	APP_SANDBOX: "https://app.sandbox.midtrans.com",
	API_PRODUCTION: "https://api.midtrans.com",
	API_SANDBOX: "https://api.sandbox.midtrans.com",
} as const;

export const MIDTRANS_PATH = {
	SNAP_TRANSACTIONS: "/snap/v1/transactions",
	SNAP_SCRIPT: "/snap/snap.js",
	STATUS_PREFIX: "/v2/",
	STATUS_SUFFIX: "/status",
} as const;

export const MIDTRANS_TRANSACTION_STATUS = {
	CAPTURE: "capture",
	SETTLEMENT: "settlement",
	PENDING: "pending",
	DENY: "deny",
	CANCEL: "cancel",
	EXPIRE: "expire",
	FAILURE: "failure",
	REFUND: "refund",
	PARTIAL_REFUND: "partial_refund",
	CHARGEBACK: "chargeback",
	PARTIAL_CHARGEBACK: "partial_chargeback",
	AUTHORIZE: "authorize",
} as const;

export type TMidtransTransactionStatus =
	(typeof MIDTRANS_TRANSACTION_STATUS)[keyof typeof MIDTRANS_TRANSACTION_STATUS];

export const MIDTRANS_TRANSACTION_STATUSES: readonly TMidtransTransactionStatus[] =
	D.values(MIDTRANS_TRANSACTION_STATUS);

export const MIDTRANS_FRAUD_STATUS = {
	ACCEPT: "accept",
	CHALLENGE: "challenge",
	DENY: "deny",
} as const;

export type TMidtransFraudStatus =
	(typeof MIDTRANS_FRAUD_STATUS)[keyof typeof MIDTRANS_FRAUD_STATUS];

export const MIDTRANS_FRAUD_STATUSES: readonly TMidtransFraudStatus[] =
	D.values(MIDTRANS_FRAUD_STATUS);
