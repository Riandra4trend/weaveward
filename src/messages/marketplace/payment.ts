export const MARKETPLACE_PAYMENT_MESSAGE = {
	METHOD_QRIS: "QRIS",
	METHOD_QRIS_DETAIL: "Scan with any banking or e-wallet app",
	METHOD_VIRTUAL_ACCOUNT: "Virtual account",
	METHOD_VIRTUAL_ACCOUNT_DETAIL: "BCA, BNI, BRI, Permata, Mandiri bill, CIMB",
	METHOD_EWALLET: "E-wallet",
	METHOD_EWALLET_DETAIL: "GoPay, ShopeePay",
	METHOD_EWALLET_DETAIL_DANA: "GoPay, ShopeePay, DANA",
	METHOD_CARD: "Card",
	METHOD_CARD_DETAIL: "Credit or debit card",
	SNAP_ITEM_NAME: (product: string, option: string, license: string): string =>
		`${product}, ${option}, ${license}`,
	SNAP_DISCOUNT_NAME: (code: string): string => `Discount ${code}`,
	GATEWAY_UNREACHABLE:
		"The payment provider could not be reached. Please try again.",
	GATEWAY_FAILED:
		"The payment provider did not accept the request. Please try again.",
	SIGNATURE_INVALID: "The payment notification signature is not valid.",
	SIGNATURE_NOT_CONFIGURED:
		"Payment notifications cannot be verified yet. Please retry later.",
	ORDER_ACCESS_NOT_CONFIGURED: "Order links are not configured yet.",
	TYPE_CARD: "Card",
	TYPE_BANK_TRANSFER: "Virtual account",
	TYPE_ECHANNEL: "Mandiri bill",
	TYPE_QRIS: "QRIS",
	TYPE_GOPAY: "GoPay",
	TYPE_SHOPEEPAY: "ShopeePay",
	TYPE_DANA: "DANA",
	TYPE_FREE: "No payment needed",
	TYPE_OTHER: "Online payment",
	TYPE_NONE: "Not chosen yet",
} as const;
