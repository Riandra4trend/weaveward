import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	EMAIL_BLOCK,
	escapeHtml,
	type TEmailBlock,
	type TEmailDocument,
} from "./blocks";
import {
	EMAIL_SUPPORT_ADDRESS,
	emailCompanyLine,
	emailFooterLinks,
	emailHomeUrl,
	emailLogoUrl,
	type TEmailFooterLink,
} from "./footer";
import {
	buttonHtml,
	filesHtml,
	joinHtml,
	listHtml,
	presentationTable,
	receiptHtml,
	securityHtml,
	summaryHtml,
} from "./html-parts";
import {
	EMAIL_LOGO,
	EMAIL_OUTLOOK_FONT,
	EMAIL_SIZE,
	EMAIL_STYLE as S,
} from "./theme";

const COPY = MARKETPLACE_MESSAGE.EMAIL;
const PREHEADER_FILLER = "&#847;&zwnj;&nbsp;";
const PREHEADER_FILLER_COUNT = 80;
const LINK_SEPARATOR = "&nbsp;&nbsp;&#183;&nbsp;&nbsp;";
const SENTENCE_END = ".";

const HEAD_CSS = joinHtml([
	":root{color-scheme:light;supported-color-schemes:light}",
	"body{margin:0;padding:0;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}",
	"table,td{border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt}",
	"img{border:0;outline:none;text-decoration:none;-ms-interpolation-mode:bicubic}",
	"a[x-apple-data-detectors]{color:inherit!important;text-decoration:none!important}",
	"u+#body a{color:inherit;text-decoration:none}",
	"@media (max-width:620px){.ww-gutter{padding-left:24px!important;padding-right:24px!important}.ww-title{font-size:24px!important;line-height:31px!important}}",
]);

const OUTLOOK_HEAD = `<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><style>body,table,td,p,a,h1,h2,span{font-family:${EMAIL_OUTLOOK_FONT}!important}</style><![endif]-->`;

const blockHtml = (block: TEmailBlock): string =>
	match(block)
		.with(
			{ kind: EMAIL_BLOCK.PARAGRAPH },
			(value): string => `<p style="${S.TEXT}">${escapeHtml(value.text)}</p>`,
		)
		.with(
			{ kind: EMAIL_BLOCK.HEADING },
			(value): string =>
				`<h2 style="${S.SECTION}">${escapeHtml(value.text)}</h2>`,
		)
		.with(
			{ kind: EMAIL_BLOCK.NOTE },
			(value): string => `<p style="${S.NOTE}">${escapeHtml(value.text)}</p>`,
		)
		.with({ kind: EMAIL_BLOCK.BUTTON }, (value): string =>
			buttonHtml(value.label, value.href, value.fallback),
		)
		.with({ kind: EMAIL_BLOCK.STEPS }, (value): string =>
			listHtml(value.items, true),
		)
		.with({ kind: EMAIL_BLOCK.BULLETS }, (value): string =>
			listHtml(value.items, false),
		)
		.with({ kind: EMAIL_BLOCK.SUMMARY }, (value): string =>
			summaryHtml(value.rows),
		)
		.with({ kind: EMAIL_BLOCK.RECEIPT }, (value): string =>
			receiptHtml(
				value.heading,
				value.amountHeading,
				value.lines,
				value.totals,
			),
		)
		.with({ kind: EMAIL_BLOCK.FILES }, (value): string =>
			filesHtml(value.files),
		)
		.with({ kind: EMAIL_BLOCK.SECURITY }, (value): string =>
			securityHtml(value.title, value.items),
		)
		.exhaustive();

const headHtml = (subject: string): string =>
	`<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="X-UA-Compatible" content="IE=edge"><meta name="x-apple-disable-message-reformatting"><meta name="format-detection" content="telephone=no,date=no,address=no,email=no,url=no"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${escapeHtml(subject)}</title>${OUTLOOK_HEAD}<style>${HEAD_CSS}</style></head>`;

const headerHtml = (origin: string): string =>
	`<tr><td class="ww-gutter" style="${S.HEADER}">${presentationTable(
		S.TABLE,
		`<tr><td style="${S.HEADER_LOGO}"><a href="${escapeHtml(emailHomeUrl(origin))}" target="_blank" style="text-decoration:none"><img src="${escapeHtml(emailLogoUrl(origin))}" width="${EMAIL_LOGO.WIDTH}" height="${EMAIL_LOGO.HEIGHT}" alt="${escapeHtml(COPY.BRAND)}" style="${S.LOGO}"></a></td><td style="${S.HEADER_LABEL}">${escapeHtml(COPY.BRAND_PRODUCT)}</td></tr>`,
	)}</td></tr>`;

const footerLink = (link: TEmailFooterLink): string =>
	`<a href="${escapeHtml(link.href)}" target="_blank" style="${S.FOOTER_LINK}">${escapeHtml(link.label)}</a>`;

const footerHtml = (origin: string, reason: string): string =>
	`<tr><td class="ww-gutter" style="${S.FOOTER}">${presentationTable(
		S.TABLE,
		`<tr><td style="${S.FOOTER_RULE}">${joinHtml([
			`<p style="${S.FOOTER_BRAND}">${escapeHtml(COPY.PRODUCT_NAME)}</p>`,
			`<p style="${S.FOOTER_TEXT}">${escapeHtml(COPY.FOOTER_ABOUT)}</p>`,
			`<p style="${S.FOOTER_LINKS}">${A.join(A.map(emailFooterLinks(origin), footerLink), LINK_SEPARATOR)}</p>`,
			`<p style="${S.FOOTER_TEXT}">${escapeHtml(COPY.FOOTER_SUPPORT)} <a href="mailto:${EMAIL_SUPPORT_ADDRESS}" style="${S.FOOTER_INLINE_LINK}">${EMAIL_SUPPORT_ADDRESS}</a>${SENTENCE_END}</p>`,
			`<p style="${S.FOOTER_SMALL}">${escapeHtml(reason)}</p>`,
			`<p style="${S.FOOTER_SMALL}">${escapeHtml(emailCompanyLine())}</p>`,
		])}</td></tr>`,
	)}</td></tr>`;

const contentHtml = (document: TEmailDocument): string =>
	`<tr><td class="ww-gutter" style="${S.CONTENT}">${joinHtml([
		`<p style="${S.EYEBROW}">${escapeHtml(document.eyebrow)}</p>`,
		`<h1 class="ww-title" style="${S.TITLE}">${escapeHtml(document.heading)}</h1>`,
		document.greeting
			? `<p style="${S.GREETING}">${escapeHtml(document.greeting)}</p>`
			: "",
		...A.map(document.blocks, blockHtml),
	])}</td></tr>`;

export const renderEmailHtml = (
	document: TEmailDocument,
	origin: string,
): string =>
	joinHtml([
		'<!DOCTYPE html><html lang="en" dir="ltr" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">',
		headHtml(document.subject),
		`<body id="body" style="${S.BODY}">`,
		`<div style="${S.PREHEADER}">${escapeHtml(document.preheader)}${joinHtml(A.make(PREHEADER_FILLER_COUNT, PREHEADER_FILLER))}</div>`,
		`<div role="article" aria-roledescription="email" aria-label="${escapeHtml(document.subject)}" lang="en" dir="ltr" style="${S.OUTER}">`,
		`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="${S.OUTER}"><tr><td align="center" style="padding:0">`,
		`<!--[if mso]><table role="presentation" width="${EMAIL_SIZE.WIDTH}" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->`,
		`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="${S.COLUMN}">`,
		headerHtml(origin),
		contentHtml(document),
		footerHtml(origin, document.reason),
		"</table><!--[if mso]></td></tr></table><![endif]--></td></tr></table></div></body></html>",
	]);
