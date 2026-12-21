export const MARKETPLACE_ACCOUNT_ORDERS_MESSAGE = {
	ORDERS_EYEBROW: "Orders",
	ORDERS_TITLE: "Your orders",
	ORDERS_DESCRIPTION:
		"Every checkout you started, with its status and total. Open an order for the full receipt.",
	ORDERS_EMPTY_TITLE: "No orders yet",
	ORDERS_EMPTY_BODY:
		"When you check out, your order appears here with its payment status.",
	ORDERS_EMPTY_ACTION: "Browse the catalog",
	ORDER_PLACED: (date: string): string => `Placed ${date}`,
	ORDER_ITEMS: (count: number): string =>
		count === 1 ? "1 item" : `${count} items`,
	ORDER_MORE_ITEMS: (count: number): string => `and ${count} more`,
	ORDER_TOTAL: "Total",
	ORDER_VIEW: "View order",
	ORDER_VIEW_LABEL: (orderNumber: string): string =>
		`View order ${orderNumber}`,
	ORDER_COMPLETE_PAYMENT: "Complete payment",
	ORDER_COMPLETE_PAYMENT_LABEL: (orderNumber: string): string =>
		`Complete payment for order ${orderNumber}`,
	ORDER_LIST_LABEL: "Orders",
	PAYMENTS_EYEBROW: "Payments",
	PAYMENTS_TITLE: "Payment history",
	PAYMENTS_DESCRIPTION:
		"Status, method and every update our payment provider reported for each order.",
	PAYMENTS_EMPTY_TITLE: "No payments yet",
	PAYMENTS_EMPTY_BODY: "Payments appear here once you complete a checkout.",
	PAYMENT_METHOD: "Method",
	PAYMENT_TOTAL: "Amount",
	PAYMENT_PAID: "Paid on",
	PAYMENT_STARTED: "Started",
	PAYMENT_NOT_PAID: "Not paid",
	PAYMENT_TIMELINE: "Payment updates",
	PAYMENT_TIMELINE_EMPTY: "No updates from the payment provider yet.",
	PAYMENT_TIMELINE_LABEL: (orderNumber: string): string =>
		`Payment updates for order ${orderNumber}`,
	EVENT_CAPTURE: "Card payment captured",
	EVENT_SETTLEMENT: "Payment settled",
	EVENT_PENDING: "Waiting for payment",
	EVENT_DENY: "Payment denied",
	EVENT_CANCEL: "Payment cancelled",
	EVENT_EXPIRE: "Payment window expired",
	EVENT_FAILURE: "Payment failed",
	EVENT_REFUND: "Payment refunded",
	EVENT_PARTIAL_REFUND: "Partially refunded",
	EVENT_CHARGEBACK: "Chargeback",
	EVENT_PARTIAL_CHARGEBACK: "Partial chargeback",
	EVENT_AUTHORIZE: "Card authorised",
	EVENT_OTHER: "Payment update",
	EVENT_VIA: (method: string): string => `via ${method}`,
	RECEIPTS_EYEBROW: "Receipts",
	RECEIPTS_TITLE: "Receipts",
	RECEIPTS_DESCRIPTION:
		"Paid and refunded orders. Open a receipt to print it or save it as a PDF.",
	RECEIPTS_EMPTY_TITLE: "No receipts yet",
	RECEIPTS_EMPTY_BODY: "A receipt is created as soon as an order is paid.",
	RECEIPT_LINES_LABEL: (orderNumber: string): string =>
		`Items in order ${orderNumber}`,
	RECEIPT_LINE_DETAIL: (option: string, license: string): string =>
		`${option}, ${license} license`,
	RECEIPT_QUANTITY: (quantity: number): string => `Qty ${quantity}`,
	RECEIPT_SUBTOTAL: "Subtotal",
	RECEIPT_DISCOUNT: "Discount",
	RECEIPT_TOTAL: "Total",
	RECEIPT_OPEN: "Open printable receipt",
	RECEIPT_OPEN_LABEL: (orderNumber: string): string =>
		`Open the printable receipt for order ${orderNumber}`,
} as const;
