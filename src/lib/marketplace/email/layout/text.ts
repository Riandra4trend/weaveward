import { A, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	EMAIL_BLOCK,
	type TEmailBlock,
	type TEmailDocument,
	type TEmailFile,
	type TEmailReceiptLine,
	type TEmailSummaryRow,
	type TEmailTotal,
} from "./blocks";
import {
	EMAIL_SUPPORT_ADDRESS,
	emailCompanyLine,
	emailFooterLinks,
	type TEmailFooterLink,
} from "./footer";

const COPY = MARKETPLACE_MESSAGE.EMAIL;
const LINE_BREAK = "\n";
const PARAGRAPH_BREAK = "\n\n";
const BULLET = "- ";
const INDENT = "  ";
const GAP = "  ";
const VALUE_SEPARATOR = ": ";
const SPACE = " ";
const SENTENCE_END = ".";
const SIGNATURE = "--";
const TEXT_WIDTH = 60;
const RULE = S.repeat("-", TEXT_WIDTH);

const lines = (parts: readonly string[]): string => A.join(parts, LINE_BREAK);

const columns = (left: string, right: string): string => {
	const room = TEXT_WIDTH - right.length;
	return left.length + GAP.length <= room
		? `${left.padEnd(room)}${right}`
		: `${left}${GAP}${right}`;
};

const summaryText = (rows: readonly TEmailSummaryRow[]): string => {
	const width =
		Math.max(
			...A.map(rows, (row: TEmailSummaryRow): number => row.label.length),
		) + GAP.length;
	return lines(
		A.map(
			rows,
			(row: TEmailSummaryRow): string =>
				`${row.label.padEnd(width)}${row.value}`,
		),
	);
};

const receiptLineText = (line: TEmailReceiptLine): string =>
	lines([columns(line.label, line.amount), `${INDENT}${line.detail}`]);

const totalText = (total: TEmailTotal): string =>
	total.strong
		? lines([RULE, columns(S.toUpperCase(total.label), total.amount)])
		: columns(total.label, total.amount);

const fileText = (file: TEmailFile): string =>
	lines([
		file.title,
		`${INDENT}${file.detail}`,
		`${INDENT}${file.note}`,
		...(file.href
			? [`${INDENT}${file.action}${VALUE_SEPARATOR}${file.href}`]
			: []),
	]);

const blockText = (block: TEmailBlock): string =>
	match(block)
		.with({ kind: EMAIL_BLOCK.PARAGRAPH }, (value): string => value.text)
		.with({ kind: EMAIL_BLOCK.NOTE }, (value): string => value.text)
		.with({ kind: EMAIL_BLOCK.HEADING }, (value): string =>
			S.toUpperCase(value.text),
		)
		.with(
			{ kind: EMAIL_BLOCK.BUTTON },
			(value): string => `${value.label}${VALUE_SEPARATOR}${value.href}`,
		)
		.with({ kind: EMAIL_BLOCK.STEPS }, (value): string =>
			lines(
				A.mapWithIndex(
					value.items,
					(index: number, item: string): string => `${index + 1}. ${item}`,
				),
			),
		)
		.with({ kind: EMAIL_BLOCK.BULLETS }, (value): string =>
			lines(A.map(value.items, (item: string): string => `${BULLET}${item}`)),
		)
		.with({ kind: EMAIL_BLOCK.SUMMARY }, (value): string =>
			summaryText(value.rows),
		)
		.with({ kind: EMAIL_BLOCK.RECEIPT }, (value): string =>
			lines([
				columns(
					S.toUpperCase(value.heading),
					S.toUpperCase(value.amountHeading),
				),
				RULE,
				A.join(A.map(value.lines, receiptLineText), PARAGRAPH_BREAK),
				RULE,
				...A.map(value.totals, totalText),
			]),
		)
		.with({ kind: EMAIL_BLOCK.FILES }, (value): string =>
			A.join(A.map(value.files, fileText), PARAGRAPH_BREAK),
		)
		.with({ kind: EMAIL_BLOCK.SECURITY }, (value): string =>
			lines([
				S.toUpperCase(value.title),
				...A.map(value.items, (item: string): string => `${BULLET}${item}`),
			]),
		)
		.exhaustive();

const footerText = (origin: string, reason: string): string =>
	A.join(
		[
			lines([
				SIGNATURE,
				COPY.PRODUCT_NAME,
				COPY.FOOTER_ABOUT,
				`${COPY.FOOTER_SUPPORT}${SPACE}${EMAIL_SUPPORT_ADDRESS}${SENTENCE_END}`,
			]),
			lines(
				A.map(
					emailFooterLinks(origin),
					(link: TEmailFooterLink): string =>
						`${link.label}${VALUE_SEPARATOR}${link.href}`,
				),
			),
			lines([reason, emailCompanyLine()]),
		],
		PARAGRAPH_BREAK,
	);

export const renderEmailText = (
	document: TEmailDocument,
	origin: string,
): string =>
	A.join(
		[
			S.toUpperCase(COPY.PRODUCT_NAME),
			lines([S.toUpperCase(document.eyebrow), document.heading]),
			...(document.greeting ? [document.greeting] : []),
			...A.map(document.blocks, blockText),
			footerText(origin, document.reason),
		],
		PARAGRAPH_BREAK,
	);
