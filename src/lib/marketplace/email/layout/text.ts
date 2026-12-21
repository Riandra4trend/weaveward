import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { MARKETPLACE_MESSAGE } from "@/messages";
import type { TEmailContent } from "../types";
import { renderEmailHtml } from "./html";
import {
	EMAIL_BLOCK,
	type TEmailBlock,
	type TEmailDocument,
	type TEmailLink,
	type TEmailRow,
} from "./blocks";

const LINE_BREAK = "\n";
const PARAGRAPH_BREAK = "\n\n";
const BULLET = "- ";
const VALUE_SEPARATOR = ": ";
const DETAIL_PREFIX = "  ";

const rowText = (row: TEmailRow): string =>
	row.detail
		? `${row.label}${VALUE_SEPARATOR}${row.value}${LINE_BREAK}${DETAIL_PREFIX}${row.detail}`
		: `${row.label}${VALUE_SEPARATOR}${row.value}`;

const linkText = (link: TEmailLink): string =>
	A.join(
		[
			`${BULLET}${link.label}`,
			...(link.href
				? [`${DETAIL_PREFIX}${link.action}${VALUE_SEPARATOR}${link.href}`]
				: []),
			`${DETAIL_PREFIX}${link.note}`,
		],
		LINE_BREAK,
	);

const blockText = (block: TEmailBlock): string =>
	match(block)
		.with({ kind: EMAIL_BLOCK.PARAGRAPH }, (value): string => value.text)
		.with({ kind: EMAIL_BLOCK.NOTE }, (value): string => value.text)
		.with({ kind: EMAIL_BLOCK.HEADING }, (value): string => value.text)
		.with(
			{ kind: EMAIL_BLOCK.BUTTON },
			(value): string => `${value.label}${VALUE_SEPARATOR}${value.href}`,
		)
		.with({ kind: EMAIL_BLOCK.STEPS }, (value): string =>
			A.join(
				A.mapWithIndex(
					value.items,
					(index: number, item: string): string => `${index + 1}. ${item}`,
				),
				LINE_BREAK,
			),
		)
		.with({ kind: EMAIL_BLOCK.ROWS }, (value): string =>
			A.join(A.map(value.rows, rowText), LINE_BREAK),
		)
		.with({ kind: EMAIL_BLOCK.LINKS }, (value): string =>
			A.join(A.map(value.links, linkText), PARAGRAPH_BREAK),
		)
		.exhaustive();

export const renderEmailText = (document: TEmailDocument): string =>
	A.join(
		[
			`${MARKETPLACE_MESSAGE.EMAIL.BRAND_TAGLINE}`,
			document.heading,
			document.greeting,
			...A.map(document.blocks, blockText),
			MARKETPLACE_MESSAGE.EMAIL.FOOTER_HELP,
			MARKETPLACE_MESSAGE.EMAIL.FOOTER,
		],
		PARAGRAPH_BREAK,
	);

export const renderEmail = (document: TEmailDocument): TEmailContent => ({
	subject: document.subject,
	html: renderEmailHtml(document),
	text: renderEmailText(document),
});
