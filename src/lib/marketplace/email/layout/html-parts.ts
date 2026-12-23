import { A } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	escapeHtml,
	type TEmailFile,
	type TEmailReceiptLine,
	type TEmailSummaryRow,
	type TEmailTotal,
} from "./blocks";
import {
	EMAIL_COLOR,
	EMAIL_OUTLOOK_FONT,
	EMAIL_SIZE,
	EMAIL_STYLE as S,
} from "./theme";

const NO_SEPARATOR = "";
const BULLET = "&#8226;";
const STEP_SUFFIX = ".";
const TABLE_ATTRIBUTES =
	'role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"';

export const joinHtml = (parts: readonly string[]): string =>
	A.join(parts, NO_SEPARATOR);

export const presentationTable = (style: string, rows: string): string =>
	`<table ${TABLE_ATTRIBUTES} style="${style}">${rows}</table>`;

export const spaced = (paddingTop: number, inner: string): string =>
	presentationTable(
		S.TABLE,
		`<tr><td style="padding:${paddingTop}px 0 0">${inner}</td></tr>`,
	);

const outlookButton = (label: string, href: string): string => {
	const width =
		label.length * EMAIL_SIZE.BUTTON_CHARACTER + EMAIL_SIZE.BUTTON_PADDING;
	return `<!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${href}" style="height:${EMAIL_SIZE.BUTTON_HEIGHT}px;v-text-anchor:middle;width:${width}px;" arcsize="12%" strokecolor="${EMAIL_COLOR.BRAND}" fillcolor="${EMAIL_COLOR.BRAND}"><w:anchorlock/><center style="color:${EMAIL_COLOR.ON_BRAND};font-family:${EMAIL_OUTLOOK_FONT};font-size:15px;font-weight:bold;">${label}</center></v:roundrect><![endif]-->`;
};

export const buttonHtml = (
	label: string,
	href: string,
	fallback: boolean,
): string => {
	const url = escapeHtml(href);
	const text = escapeHtml(label);
	const link = fallback
		? `<p style="${S.FALLBACK}">${escapeHtml(MARKETPLACE_MESSAGE.EMAIL.LINK_FALLBACK)}<br><a href="${url}" style="${S.FALLBACK_LINK}">${url}</a></p>`
		: "";
	return `${presentationTable(
		S.TABLE,
		`<tr><td style="${S.BUTTON_WRAP}">${outlookButton(text, url)}<!--[if !mso]><!--><a href="${url}" target="_blank" style="${S.BUTTON}">${text}</a><!--<![endif]--></td></tr>`,
	)}${link}`;
};

export const listHtml = (items: readonly string[], numbered: boolean): string =>
	spaced(
		4,
		presentationTable(
			S.TABLE,
			joinHtml(
				A.mapWithIndex(
					items,
					(index: number, item: string): string =>
						`<tr><td style="${numbered ? S.STEP_NUMBER : S.STEP_BULLET}">${numbered ? `${index + 1}${STEP_SUFFIX}` : BULLET}</td><td style="${S.STEP_TEXT}">${escapeHtml(item)}</td></tr>`,
				),
			),
		),
	);

export const summaryHtml = (rows: readonly TEmailSummaryRow[]): string =>
	spaced(
		28,
		presentationTable(
			S.PANEL,
			joinHtml(
				A.mapWithIndex(rows, (index: number, row: TEmailSummaryRow): string => {
					const rule = index === 0 ? "" : `;${S.SUMMARY_RULE}`;
					return `<tr><td style="${S.SUMMARY_LABEL}${rule}">${escapeHtml(row.label)}</td><td style="${S.SUMMARY_VALUE}${rule}">${escapeHtml(row.value)}</td></tr>`;
				}),
			),
		),
	);

const receiptLine = (line: TEmailReceiptLine): string =>
	`<tr><td style="${S.LINE_LABEL}">${escapeHtml(line.label)}<span style="${S.LINE_DETAIL}">${escapeHtml(line.detail)}</span></td><td style="${S.LINE_AMOUNT}">${escapeHtml(line.amount)}</td></tr>`;

const totalRow = (total: TEmailTotal): string =>
	total.strong
		? `<tr><td colspan="2" style="height:16px;font-size:0;line-height:0">&nbsp;</td></tr><tr><td style="${S.GRAND_LABEL}">${escapeHtml(total.label)}</td><td style="${S.GRAND_AMOUNT}">${escapeHtml(total.amount)}</td></tr>`
		: `<tr><td style="${S.TOTAL_LABEL}">${escapeHtml(total.label)}</td><td style="${S.TOTAL_AMOUNT}">${escapeHtml(total.amount)}</td></tr>`;

export const receiptHtml = (
	heading: string,
	amountHeading: string,
	lines: readonly TEmailReceiptLine[],
	totals: readonly TEmailTotal[],
): string =>
	spaced(
		36,
		presentationTable(
			S.TABLE,
			joinHtml([
				`<tr><td style="${S.COLUMN_HEAD}">${escapeHtml(heading)}</td><td style="${S.COLUMN_HEAD};text-align:right">${escapeHtml(amountHeading)}</td></tr>`,
				...A.map(lines, receiptLine),
				...A.map(totals, totalRow),
			]),
		),
	);

const fileRow = (file: TEmailFile): string => {
	const action = file.href
		? `<a href="${escapeHtml(file.href)}" target="_blank" style="${S.FILE_BUTTON}">${escapeHtml(file.action)}</a>`
		: `<span style="${S.FILE_STATUS}">${escapeHtml(file.action)}</span>`;
	return `<tr><td style="${S.FILE_INFO}">${escapeHtml(file.title)}<span style="${S.FILE_DETAIL}">${escapeHtml(file.detail)}</span><span style="${S.FILE_NOTE}">${escapeHtml(file.note)}</span></td><td style="${S.FILE_ACTION}">${action}</td></tr>`;
};

export const filesHtml = (files: readonly TEmailFile[]): string =>
	presentationTable(S.TABLE, joinHtml(A.map(files, fileRow)));

export const securityHtml = (title: string, items: readonly string[]): string =>
	spaced(
		32,
		presentationTable(
			S.PANEL,
			`<tr><td style="${S.SECURITY_CELL}"><p style="${S.SECURITY_TITLE}">${escapeHtml(title)}</p>${presentationTable(
				S.TABLE,
				joinHtml(
					A.map(
						items,
						(item: string): string =>
							`<tr><td style="${S.SECURITY_BULLET}">${BULLET}</td><td style="${S.SECURITY_TEXT}">${escapeHtml(item)}</td></tr>`,
					),
				),
			)}</td></tr>`,
		),
	);
