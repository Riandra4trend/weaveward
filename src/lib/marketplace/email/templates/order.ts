import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { PURCHASE_OPTION, type TPurchaseOption } from "../../constants";
import type { TMarketplaceOrderItem } from "../../schema/order";
import { formatIdr } from "@/components/marketplace/format-idr";
import { fillMessage, formatMarketplaceDateTime } from "../format";
import {
	EMAIL_BLOCK,
	type TEmailBlock,
	type TEmailRow,
} from "../layout/blocks";
import { renderEmail } from "../layout/text";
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
	paidAt: number | null;
};

const COPY = MARKETPLACE_MESSAGE.EMAIL;

export const purchaseOptionLabel = (option: TPurchaseOption): string =>
	match(option)
		.with(PURCHASE_OPTION.DESIGN, (): string => COPY.OPTION_DESIGN)
		.with(PURCHASE_OPTION.SOURCE, (): string => COPY.OPTION_SOURCE)
		.with(PURCHASE_OPTION.BUNDLE, (): string => COPY.OPTION_BUNDLE)
		.exhaustive();

const itemRow = (item: TMarketplaceOrderItem): TEmailRow => ({
	label: item.productName,
	detail: fillMessage(COPY.LINE_DETAIL, {
		option: purchaseOptionLabel(item.option),
		license: item.licenseName,
		quantity: item.quantity,
	}),
	value: formatIdr(item.lineTotalIdr),
});

const summaryBlock = (input: TOrderEmailInput): TEmailBlock => ({
	kind: EMAIL_BLOCK.ROWS,
	rows: [
		...A.map(input.items, itemRow),
		{ label: COPY.SUBTOTAL, value: formatIdr(input.subtotalIdr) },
		...(input.discountIdr > 0
			? [{ label: COPY.DISCOUNT, value: `-${formatIdr(input.discountIdr)}` }]
			: []),
		{ label: COPY.TOTAL, value: formatIdr(input.totalIdr), strong: true },
	],
});

const orderEmail = (
	input: TOrderEmailInput,
	subject: string,
	heading: string,
	body: string,
	action: string,
	extra: readonly TEmailBlock[],
): TEmailContent =>
	renderEmail({
		subject: fillMessage(subject, { number: input.orderNumber }),
		preheader: body,
		heading,
		greeting: emailGreeting(input.name),
		blocks: [
			{ kind: EMAIL_BLOCK.PARAGRAPH, text: body },
			{
				kind: EMAIL_BLOCK.HEADING,
				text: fillMessage(COPY.ORDER_LABEL, { number: input.orderNumber }),
			},
			...extra,
			summaryBlock(input),
			{ kind: EMAIL_BLOCK.BUTTON, label: action, href: input.actionUrl },
		],
	});

export const orderPendingEmail = (input: TOrderEmailInput): TEmailContent =>
	orderEmail(
		input,
		COPY.ORDER_PENDING_SUBJECT,
		COPY.ORDER_PENDING_HEADING,
		COPY.ORDER_PENDING_BODY,
		COPY.ORDER_PENDING_ACTION,
		[],
	);

export const receiptEmail = (input: TOrderEmailInput): TEmailContent =>
	orderEmail(
		input,
		COPY.RECEIPT_SUBJECT,
		COPY.RECEIPT_HEADING,
		COPY.RECEIPT_BODY,
		COPY.RECEIPT_ACTION,
		input.paidAt === null
			? []
			: [
					{
						kind: EMAIL_BLOCK.NOTE,
						text: `${COPY.RECEIPT_PAID_ON} ${formatMarketplaceDateTime(input.paidAt)}`,
					},
				],
	);

export const paymentFailedEmail = (input: TOrderEmailInput): TEmailContent =>
	orderEmail(
		input,
		COPY.FAILED_SUBJECT,
		COPY.FAILED_HEADING,
		COPY.FAILED_BODY,
		COPY.RETRY_ACTION,
		[],
	);

export const paymentExpiredEmail = (input: TOrderEmailInput): TEmailContent =>
	orderEmail(
		input,
		COPY.EXPIRED_SUBJECT,
		COPY.EXPIRED_HEADING,
		COPY.EXPIRED_BODY,
		COPY.RETRY_ACTION,
		[],
	);
