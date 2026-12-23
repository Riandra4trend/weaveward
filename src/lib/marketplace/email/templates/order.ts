import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { formatIdr } from "@/components/marketplace/format-idr";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { PURCHASE_OPTION, type TPurchaseOption } from "../../constants";
import { paymentTypeLabel } from "../../payments/payment-type-label";
import type { TMarketplaceOrderItem } from "../../schema/order";
import {
	fillMessage,
	formatMarketplaceDate,
	formatMarketplaceDateTime,
} from "../format";
import {
	EMAIL_BLOCK,
	type TEmailBlock,
	type TEmailReceiptLine,
	type TEmailSummaryRow,
	type TEmailTotal,
} from "../layout/blocks";
import { renderEmail } from "../layout/render";
import type { TEmailContent } from "../types";
import { emailGreeting } from "./account";

export type TOrderEmailInput = {
	name: string;
	orderNumber: string;
	items: readonly TMarketplaceOrderItem[];
	subtotalIdr: number;
	discountIdr: number;
	totalIdr: number;
	actionUrl: string;
	orderedAt: number;
	paidAt: number | null;
	paymentType: string | null;
};

type TOrderEmailCopy = {
	subject: string;
	heading: string;
	body: string;
	action: string;
	note: string | null;
};

const COPY = MARKETPLACE_MESSAGE.EMAIL;
const DISCOUNT_SIGN = "-";

export const purchaseOptionLabel = (option: TPurchaseOption): string =>
	match(option)
		.with(PURCHASE_OPTION.DESIGN, (): string => COPY.OPTION_DESIGN)
		.with(PURCHASE_OPTION.SOURCE, (): string => COPY.OPTION_SOURCE)
		.with(PURCHASE_OPTION.BUNDLE, (): string => COPY.OPTION_BUNDLE)
		.exhaustive();

const receiptLine = (item: TMarketplaceOrderItem): TEmailReceiptLine => ({
	label: item.productName,
	detail: fillMessage(
		item.quantity > 1 ? COPY.LINE_DETAIL_QUANTITY : COPY.LINE_DETAIL,
		{
			option: purchaseOptionLabel(item.option),
			license: item.licenseName,
			quantity: item.quantity,
		},
	),
	amount: formatIdr(item.lineTotalIdr),
});

const totals = (input: TOrderEmailInput): readonly TEmailTotal[] => [
	{ label: COPY.SUBTOTAL, amount: formatIdr(input.subtotalIdr), strong: false },
	...(input.discountIdr > 0
		? [
				{
					label: COPY.DISCOUNT,
					amount: `${DISCOUNT_SIGN}${formatIdr(input.discountIdr)}`,
					strong: false,
				},
			]
		: []),
	{ label: COPY.TOTAL, amount: formatIdr(input.totalIdr), strong: true },
];

const summaryRows = (input: TOrderEmailInput): readonly TEmailSummaryRow[] => [
	{ label: COPY.SUMMARY_ORDER_NUMBER, value: input.orderNumber },
	{
		label: COPY.SUMMARY_ORDER_DATE,
		value: formatMarketplaceDate(input.orderedAt),
	},
	...(input.paidAt === null
		? []
		: [
				{
					label: COPY.SUMMARY_PAID_AT,
					value: formatMarketplaceDateTime(input.paidAt),
				},
			]),
	...(input.paymentType === null
		? []
		: [
				{
					label: COPY.SUMMARY_PAYMENT_METHOD,
					value: paymentTypeLabel(input.paymentType),
				},
			]),
];

const orderEmail = (
	input: TOrderEmailInput,
	copy: TOrderEmailCopy,
): TEmailContent => {
	const blocks: readonly TEmailBlock[] = [
		{ kind: EMAIL_BLOCK.PARAGRAPH, text: copy.body },
		{ kind: EMAIL_BLOCK.SUMMARY, rows: summaryRows(input) },
		{
			kind: EMAIL_BLOCK.RECEIPT,
			heading: COPY.RECEIPT_ITEMS,
			amountHeading: COPY.RECEIPT_AMOUNT,
			lines: A.map(input.items, receiptLine),
			totals: totals(input),
		},
		{
			kind: EMAIL_BLOCK.BUTTON,
			label: copy.action,
			href: input.actionUrl,
			fallback: false,
		},
		...(copy.note === null
			? []
			: [{ kind: EMAIL_BLOCK.NOTE, text: copy.note } as const]),
	];
	return renderEmail({
		subject: fillMessage(copy.subject, { number: input.orderNumber }),
		preheader: copy.body,
		eyebrow: fillMessage(COPY.EYEBROW_ORDER, { number: input.orderNumber }),
		heading: copy.heading,
		greeting: emailGreeting(input.name),
		blocks,
		reason: COPY.REASON_ORDER,
	});
};

export const orderPendingEmail = (input: TOrderEmailInput): TEmailContent =>
	orderEmail(input, {
		subject: COPY.ORDER_PENDING_SUBJECT,
		heading: COPY.ORDER_PENDING_HEADING,
		body: COPY.ORDER_PENDING_BODY,
		action: COPY.ORDER_PENDING_ACTION,
		note: COPY.ORDER_PENDING_NOTE,
	});

export const receiptEmail = (input: TOrderEmailInput): TEmailContent =>
	orderEmail(input, {
		subject: COPY.RECEIPT_SUBJECT,
		heading: COPY.RECEIPT_HEADING,
		body: COPY.RECEIPT_BODY,
		action: COPY.RECEIPT_ACTION,
		note: COPY.RECEIPT_NOTE,
	});

export const paymentFailedEmail = (input: TOrderEmailInput): TEmailContent =>
	orderEmail(input, {
		subject: COPY.FAILED_SUBJECT,
		heading: COPY.FAILED_HEADING,
		body: COPY.FAILED_BODY,
		action: COPY.RETRY_ACTION,
		note: null,
	});

export const paymentExpiredEmail = (input: TOrderEmailInput): TEmailContent =>
	orderEmail(input, {
		subject: COPY.EXPIRED_SUBJECT,
		heading: COPY.EXPIRED_HEADING,
		body: COPY.EXPIRED_BODY,
		action: COPY.RETRY_ACTION,
		note: null,
	});
