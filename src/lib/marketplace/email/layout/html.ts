import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	EMAIL_BLOCK,
	escapeHtml,
	type TEmailBlock,
	type TEmailDocument,
	type TEmailLink,
	type TEmailRow,
} from "./blocks";

const FONT =
	"font-family:'Plus Jakarta Sans',-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

const STYLE = {
	BODY: `margin:0;padding:0;background:#f5f7fb;color:#0e1726;${FONT}`,
	WRAPPER: "width:100%;background:#f5f7fb;padding:32px 12px",
	CARD: "max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e4e9f0;border-radius:16px",
	HEADER: "padding:28px 32px 0",
	BRAND:
		"font-size:18px;font-weight:800;color:#0e1726;letter-spacing:-0.01em;margin:0",
	TAGLINE: "font-size:13px;color:#475467;margin:4px 0 0",
	CONTENT: "padding:24px 32px 32px",
	TITLE:
		"font-size:24px;line-height:1.3;font-weight:800;margin:0 0 16px;color:#0e1726",
	SUBTITLE: "font-size:16px;font-weight:700;margin:24px 0 8px;color:#0e1726",
	TEXT: "font-size:15px;line-height:1.6;margin:0 0 16px;color:#1f2a3d",
	NOTE: "font-size:13px;line-height:1.6;margin:0 0 12px;color:#475467",
	BUTTON:
		"display:inline-block;background:#0066fb;color:#ffffff;font-size:15px;font-weight:700;text-decoration:none;padding:14px 24px;border-radius:10px;min-height:20px",
	BUTTON_WRAP: "margin:8px 0 20px",
	FALLBACK:
		"font-size:12px;line-height:1.5;color:#475467;margin:0 0 20px;word-break:break-all",
	LIST: "margin:0 0 16px;padding-left:20px;font-size:15px;line-height:1.6;color:#1f2a3d",
	TABLE: "width:100%;border-collapse:collapse;margin:0 0 20px",
	CELL: "padding:10px 0;border-bottom:1px solid #e4e9f0;font-size:14px;vertical-align:top",
	CELL_VALUE:
		"padding:10px 0 10px 12px;border-bottom:1px solid #e4e9f0;font-size:14px;text-align:right;white-space:nowrap;vertical-align:top",
	DETAIL: "display:block;font-size:12px;color:#475467;margin-top:2px",
	LINK_BOX:
		"border:1px solid #e4e9f0;border-radius:12px;padding:14px 16px;margin:0 0 12px",
	LINK_TITLE: "font-size:14px;font-weight:700;margin:0 0 6px;color:#0e1726",
	LINK: "color:#0059e0;font-weight:700;font-size:14px",
	FOOTER:
		"max-width:600px;margin:16px auto 0;padding:0 16px;font-size:12px;line-height:1.6;color:#475467;text-align:center",
	PREHEADER:
		"display:none;max-height:0;overflow:hidden;opacity:0;color:transparent",
} as const;

const NO_SEPARATOR = "";

const join = (parts: readonly string[]): string => A.join(parts, NO_SEPARATOR);

const rowHtml = (row: TEmailRow): string => {
	const weight = row.strong ? ";font-weight:800" : "";
	const detail = row.detail
		? `<span style="${STYLE.DETAIL}">${escapeHtml(row.detail)}</span>`
		: "";
	return `<tr><td style="${STYLE.CELL}${weight}">${escapeHtml(row.label)}${detail}</td><td style="${STYLE.CELL_VALUE}${weight}">${escapeHtml(row.value)}</td></tr>`;
};

const linkHtml = (link: TEmailLink): string => {
	const action = link.href
		? `<a href="${escapeHtml(link.href)}" style="${STYLE.LINK}">${escapeHtml(link.action)}</a> `
		: "";
	return `<div style="${STYLE.LINK_BOX}"><p style="${STYLE.LINK_TITLE}">${escapeHtml(link.label)}</p><p style="${STYLE.NOTE};margin:0">${action}${escapeHtml(link.note)}</p></div>`;
};

const blockHtml = (block: TEmailBlock): string =>
	match(block)
		.with(
			{ kind: EMAIL_BLOCK.PARAGRAPH },
			(value): string =>
				`<p style="${STYLE.TEXT}">${escapeHtml(value.text)}</p>`,
		)
		.with(
			{ kind: EMAIL_BLOCK.HEADING },
			(value): string =>
				`<h2 style="${STYLE.SUBTITLE}">${escapeHtml(value.text)}</h2>`,
		)
		.with(
			{ kind: EMAIL_BLOCK.NOTE },
			(value): string =>
				`<p style="${STYLE.NOTE}">${escapeHtml(value.text)}</p>`,
		)
		.with({ kind: EMAIL_BLOCK.BUTTON }, (value): string => {
			const href = escapeHtml(value.href);
			return `<p style="${STYLE.BUTTON_WRAP}"><a href="${href}" style="${STYLE.BUTTON}">${escapeHtml(value.label)}</a></p><p style="${STYLE.FALLBACK}">${escapeHtml(MARKETPLACE_MESSAGE.EMAIL.LINK_FALLBACK)} ${href}</p>`;
		})
		.with(
			{ kind: EMAIL_BLOCK.STEPS },
			(value): string =>
				`<ol style="${STYLE.LIST}">${join(A.map(value.items, (item: string): string => `<li>${escapeHtml(item)}</li>`))}</ol>`,
		)
		.with(
			{ kind: EMAIL_BLOCK.ROWS },
			(value): string =>
				`<table role="presentation" style="${STYLE.TABLE}">${join(A.map(value.rows, rowHtml))}</table>`,
		)
		.with({ kind: EMAIL_BLOCK.LINKS }, (value): string =>
			join(A.map(value.links, linkHtml)),
		)
		.exhaustive();

export const renderEmailHtml = (document: TEmailDocument): string =>
	join([
		`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${escapeHtml(document.subject)}</title></head>`,
		`<body style="${STYLE.BODY}"><div style="${STYLE.PREHEADER}">${escapeHtml(document.preheader)}</div>`,
		`<div role="article" aria-label="${escapeHtml(document.subject)}" style="${STYLE.WRAPPER}"><div style="${STYLE.CARD}">`,
		`<div style="${STYLE.HEADER}"><p style="${STYLE.BRAND}">${escapeHtml(MARKETPLACE_MESSAGE.EMAIL.BRAND)}</p><p style="${STYLE.TAGLINE}">${escapeHtml(MARKETPLACE_MESSAGE.EMAIL.BRAND_TAGLINE)}</p></div>`,
		`<div style="${STYLE.CONTENT}"><h1 style="${STYLE.TITLE}">${escapeHtml(document.heading)}</h1><p style="${STYLE.TEXT}">${escapeHtml(document.greeting)}</p>`,
		join(A.map(document.blocks, blockHtml)),
		`</div></div><div style="${STYLE.FOOTER}"><p style="margin:0 0 4px">${escapeHtml(MARKETPLACE_MESSAGE.EMAIL.FOOTER_HELP)}</p><p style="margin:0">${escapeHtml(MARKETPLACE_MESSAGE.EMAIL.FOOTER)}</p></div></div></body></html>`,
	]);
